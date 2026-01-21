import { Product } from '@/data/products';

export interface EmailParams {
  to: string;
  name: string;
  product: Product;
  downloadLink: string;
}

export async function sendProductEmail(params: EmailParams): Promise<boolean> {
  const emailContent = {
    to: params.to,
    subject: `Your Digital Product: ${params.product.name}`,
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #ea580c 0%, #fb923c 100%); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
            .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px; }
            .button { display: inline-block; background: #ea580c; color: white; padding: 15px 30px; text-decoration: none; border-radius: 8px; font-weight: bold; margin: 20px 0; }
            .footer { text-align: center; margin-top: 30px; color: #666; font-size: 12px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Thank You for Your Purchase!</h1>
            </div>
            <div class="content">
              <h2>Hi ${params.name},</h2>
              <p>Thank you for purchasing <strong>${params.product.name}</strong> from DigiStore!</p>
              <p>${params.product.description}</p>
              <p>Your digital product is ready for download. Click the button below to access your purchase:</p>
              <div style="text-align: center;">
                <a href="${params.downloadLink}" class="button">Download Now</a>
              </div>
              <p><strong>Order Details:</strong></p>
              <ul>
                <li>Product: ${params.product.name}</li>
                <li>Price: $${params.product.price}</li>
                <li>Download Link: <a href="${params.downloadLink}">${params.downloadLink}</a></li>
              </ul>
              <p><strong>Important:</strong> Save this email for future reference. You can download your product anytime using the link above.</p>
              <p>If you have any questions or need assistance, please contact us at support@digistore.com</p>
              <p>Best regards,<br>The DigiStore Team</p>
            </div>
            <div class="footer">
              <p>&copy; ${new Date().getFullYear()} DigiStore. All rights reserved.</p>
            </div>
          </div>
        </body>
      </html>
    `,
  };

  try {
    console.log('Email would be sent:', emailContent);
    return true;
  } catch (error) {
    console.error('Email sending failed:', error);
    return false;
  }
}
