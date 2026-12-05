/** @type {import('next').NextConfig} */
const nextConfig = {
    images : {
        remotePatterns : [
            {
                protocol : "https" ,
                hostname : "media.thairath.co.th"
            }
        ]
    }
};

export default nextConfig;
