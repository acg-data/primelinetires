// Resend email integration for Prime Line Tires
import { Resend } from 'resend';

let connectionSettings: any;

async function getCredentials() {
  const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME;
  const xReplitToken = process.env.REPL_IDENTITY 
    ? 'repl ' + process.env.REPL_IDENTITY 
    : process.env.WEB_REPL_RENEWAL 
    ? 'depl ' + process.env.WEB_REPL_RENEWAL 
    : null;

  if (!xReplitToken) {
    throw new Error('X_REPLIT_TOKEN not found for repl/depl');
  }

  connectionSettings = await fetch(
    'https://' + hostname + '/api/v2/connection?include_secrets=true&connector_names=resend',
    {
      headers: {
        'Accept': 'application/json',
        'X_REPLIT_TOKEN': xReplitToken
      }
    }
  ).then(res => res.json()).then(data => data.items?.[0]);

  if (!connectionSettings || (!connectionSettings.settings.api_key)) {
    throw new Error('Resend not connected');
  }
  return { apiKey: connectionSettings.settings.api_key, fromEmail: connectionSettings.settings.from_email };
}

// WARNING: Never cache this client.
// Access tokens expire, so a new client must be created each time.
export async function getUncachableResendClient() {
  const credentials = await getCredentials();
  return {
    client: new Resend(credentials.apiKey),
    fromEmail: connectionSettings.settings.from_email
  };
}

const RECIPIENT_EMAILS = [
  'justin@aryocg.com',
  'sales@primelinetiresinc.com',
  'jeissler7@gmail.com'
];

interface QuoteFormData {
  tireType: string;
  company: string;
  name: string;
  email: string;
  phone: string;
  additionalInfo?: string;
}

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  company?: string;
  message: string;
}

interface CareerFormData {
  name: string;
  phone: string;
  email: string;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  howHeard?: string;
  dateOfApplication?: string;
  startDate?: string;
}

export async function sendQuoteEmail(data: QuoteFormData) {
  const { client, fromEmail } = await getUncachableResendClient();
  
  const htmlContent = `
    <h2>New Quote Request from Prime Line Tires Website</h2>
    <hr/>
    <p><strong>Tire Brand:</strong> ${data.tireType}</p>
    <p><strong>Company/Fleet Name:</strong> ${data.company}</p>
    <p><strong>Contact Name:</strong> ${data.name}</p>
    <p><strong>Email:</strong> ${data.email || 'Not provided'}</p>
    <p><strong>Phone:</strong> ${data.phone}</p>
    ${data.additionalInfo ? `<p><strong>Additional Info:</strong> ${data.additionalInfo}</p>` : ''}
    <hr/>
    <p style="color: #666; font-size: 12px;">This message was sent from the Prime Line Tires website quote form.</p>
  `;

  const result = await client.emails.send({
    from: fromEmail,
    to: RECIPIENT_EMAILS,
    subject: `New Quote Request - ${data.company}`,
    html: htmlContent,
  });

  return result;
}

export async function sendContactEmail(data: ContactFormData) {
  const { client, fromEmail } = await getUncachableResendClient();
  
  const htmlContent = `
    <h2>New Contact Form Submission from Prime Line Tires Website</h2>
    <hr/>
    <p><strong>Name:</strong> ${data.name}</p>
    <p><strong>Email:</strong> ${data.email}</p>
    <p><strong>Phone:</strong> ${data.phone}</p>
    ${data.company ? `<p><strong>Company:</strong> ${data.company}</p>` : ''}
    <p><strong>Message:</strong></p>
    <p>${data.message}</p>
    <hr/>
    <p style="color: #666; font-size: 12px;">This message was sent from the Prime Line Tires website contact form.</p>
  `;

  const result = await client.emails.send({
    from: fromEmail,
    to: RECIPIENT_EMAILS,
    subject: `Contact Form - ${data.name}`,
    html: htmlContent,
  });

  return result;
}

interface BrochureFormData {
  name: string;
  email: string;
}

export async function sendBrochureEmail(data: BrochureFormData, siteUrl: string) {
  const { client, fromEmail } = await getUncachableResendClient();

  const brochureUrl = `${siteUrl}/prime-line-tires-catalog.html`;

  const userHtml = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #222;">
      <div style="background: #cc1111; padding: 24px 32px;">
        <h1 style="color: #fff; margin: 0; font-size: 22px;">Prime Line Tires, Inc.</h1>
        <p style="color: rgba(255,255,255,0.85); margin: 6px 0 0; font-size: 14px;">Commercial Truck Tire Wholesale Supplier</p>
      </div>
      <div style="padding: 32px;">
        <p style="font-size: 16px;">Hi ${data.name},</p>
        <p>Thank you for your interest in Prime Line Tires! Your product brochure is ready to view below.</p>
        <p>It includes our full lineup of commercial truck tires with pricing, sizes, and specifications across all brands including Dynamo, APLUS, ARISUN, RBP, Pirelli, Firestone, Bridgestone, Yokohama, and Continental.</p>
        <div style="text-align: center; margin: 32px 0;">
          <a href="${brochureUrl}" style="background: #cc1111; color: #fff; text-decoration: none; padding: 14px 32px; border-radius: 6px; font-size: 16px; font-weight: bold; display: inline-block;">
            View Product Brochure
          </a>
        </div>
        <p style="font-size: 14px; color: #555;">Or copy this link: <a href="${brochureUrl}" style="color: #cc1111;">${brochureUrl}</a></p>
        <hr style="border: none; border-top: 1px solid #eee; margin: 24px 0;" />
        <p style="font-size: 14px; color: #555;">Have questions or ready to order? Contact us:</p>
        <p style="font-size: 14px;"><strong>📞 (323) 342-5080</strong></p>
        <p style="font-size: 14px;">2104 E 57th Street, Vernon, CA 90058</p>
        <p style="font-size: 14px; color: #555;">Mon–Fri: 7AM–5PM &nbsp;|&nbsp; Sat: By Appointment</p>
      </div>
      <div style="background: #f5f5f5; padding: 16px 32px; font-size: 12px; color: #888;">
        You received this email because you requested a brochure from primelinetiresinc.com
      </div>
    </div>
  `;

  const internalHtml = `
    <h2>New Brochure Download Request</h2>
    <hr/>
    <p><strong>Name:</strong> ${data.name}</p>
    <p><strong>Email:</strong> ${data.email}</p>
    <hr/>
    <p style="color: #666; font-size: 12px;">This lead was captured via the Download Brochure form on the Prime Line Tires website.</p>
  `;

  await client.emails.send({
    from: fromEmail,
    to: [data.email],
    subject: 'Your Prime Line Tires Product Brochure',
    html: userHtml,
  });

  await client.emails.send({
    from: fromEmail,
    to: RECIPIENT_EMAILS,
    subject: `Brochure Download - ${data.name} (${data.email})`,
    html: internalHtml,
  });
}

export async function sendCareerEmail(data: CareerFormData) {
  const { client, fromEmail } = await getUncachableResendClient();
  
  const htmlContent = `
    <h2>New Job Application from Prime Line Tires Website</h2>
    <hr/>
    <p><strong>Name:</strong> ${data.name}</p>
    <p><strong>Phone:</strong> ${data.phone}</p>
    <p><strong>Email:</strong> ${data.email}</p>
    ${data.address ? `<p><strong>Address:</strong> ${data.address}</p>` : ''}
    ${data.city ? `<p><strong>City:</strong> ${data.city}</p>` : ''}
    ${data.state ? `<p><strong>State:</strong> ${data.state}</p>` : ''}
    ${data.zipCode ? `<p><strong>Zip Code:</strong> ${data.zipCode}</p>` : ''}
    ${data.howHeard ? `<p><strong>How did they hear about this position:</strong> ${data.howHeard}</p>` : ''}
    ${data.dateOfApplication ? `<p><strong>Date of Application:</strong> ${data.dateOfApplication}</p>` : ''}
    ${data.startDate ? `<p><strong>Available Start Date:</strong> ${data.startDate}</p>` : ''}
    <hr/>
    <p style="color: #666; font-size: 12px;">This message was sent from the Prime Line Tires website careers form.</p>
  `;

  const result = await client.emails.send({
    from: fromEmail,
    to: RECIPIENT_EMAILS,
    subject: `Job Application - ${data.name}`,
    html: htmlContent,
  });

  return result;
}
