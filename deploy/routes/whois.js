import { Router } from 'express';
import net from 'net';

const router = Router();

// 原生 WHOIS 查询函数
const queryWhois = (domain, server = 'whois.iana.org') => {
    return new Promise((resolve, reject) => {
        const client = net.createConnection({ host: server, port: 43 }, () => {
            client.write(domain + '\r\n');
        });

        let data = '';
        client.on('data', (chunk) => { data += chunk; });
        client.on('end', () => resolve(data));
        client.on('error', (err) => reject(err));
        setTimeout(() => {
            client.destroy();
            reject(new Error('WHOIS query timeout'));
        }, 10000);
    });
};

// WHOIS 查询接口
router.post('/lookup', async (req, res) => {
    try {
        const { domain } = req.body;
        if (!domain) {
            return res.json({ success: false, message: '域名不能为空' });
        }

        const cleanDomain = domain.replace(/^(https?:\/\/)?(www\.)?/, '').split('/')[0].trim();
        
        // 执行原生查询
        const rawResult = await queryWhois(cleanDomain);
        
        // 简单的正则解析核心字段
        const getValue = (key) => {
            const regex = new RegExp(`${key}:\\s*(.*)`, 'i');
            const match = rawResult.match(regex);
            return match ? match[1].trim() : '';
        };

        res.json({
            success: true,
            data: {
                domainName: cleanDomain,
                registrar: getValue('registrar') || getValue('Registrar Name'),
                registrarUrl: getValue('registrar url') || '',
                creationDate: getValue('creation date') || getValue('Created On'),
                expirationDate: getValue('registry expiry date') || getValue('Expiration Date'),
                updatedDate: getValue('updated date') || getValue('Last Updated On'),
                nameServers: getValue('name server') || [],
                status: getValue('domain status') || [],
                registrant: {
                    name: getValue('registrant name') || '',
                    organization: getValue('registrant organization') || '',
                    country: getValue('registrant country') || '',
                    email: getValue('registrant email') || '',
                },
                admin: {
                    name: getValue('admin name') || '',
                    email: getValue('admin email') || '',
                },
                tech: {
                    name: getValue('tech name') || '',
                    email: getValue('tech email') || '',
                },
                dnssec: getValue('dnssec') || '',
                raw: { raw: rawResult }
            }
        });
    } catch (error) {
        console.error('WHOIS error:', error);
        res.json({ success: false, message: '查询失败: ' + error.message });
    }
});

export default router;
