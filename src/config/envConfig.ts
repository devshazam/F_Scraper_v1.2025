import dotenv from 'dotenv';

dotenv.config();

interface Config {
  port: number;
  nodeEnv: string;
  apiKey: string;
  resendApiKey: string[][],
  NodeMailerGooglePassword: string,
}

const config: Config = {
  port: Number(process.env.PORT) || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
  apiKey: process.env.API_KEY || '',
  resendApiKey: [['info@seo-cy.ru', process.env.RESEND_SEO || ''],['info@davse.ru', process.env.RESEND_DAVSE || ''],['info@kopi34.ru', process.env.RESEND_KOPI || ''],  ],
  NodeMailerGooglePassword: process.env.NODEMAILER_GOOGLE_PASSWORD || '',
};

export default config;
