// Resend email integration for Prime Line Tires
import { Resend } from 'resend';
import type { LandingQuoteData, AdQuoteData } from "@shared/landing-quote";

export async function sendLandingQuoteEmail(data: LandingQuoteData) {
  const { client, fromEmail } = await getUncachableResendClient();
  const escape = (value: string) => value.replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[char]!));
  const fields = [
    ["Name", data.name], ["Email", data.email], ["Phone", data.phone],
    ["Buyer type", data.buyerType], ["Fleet size", data.fleetSize],
    ["Tire type", data.tireType], ["When tires are needed", data.timeframe],
    ["Tire size", data.tireSize],
  ];
  const result = await client.emails.send({
    from: fromEmail,
    to: [...RECIPIENT_EMAILS, 'vivian@aryocg.com', 'sdas@aryocg.com'],
    replyTo: data.email,
    subject: "New Landing Page Tire Quote Request",
    html: `<h2>Landing Page Tire Quote Request</h2>${fields.map(([label, value]) => `<p><strong>${label}:</strong> ${escape(value)}</p>`).join("")}`,
    text: fields.map(([label, value]) => `${label}: ${value}`).join("\n"),
  });
  if (result.error) throw new Error("Quote email delivery failed");
  return result;
}

export async function sendAdQuoteEmail(data: AdQuoteData) {
  const { client, fromEmail } = await getUncachableResendClient();
  const result = await client.emails.send({
    from: fromEmail,
    to: [...RECIPIENT_EMAILS, 'vivian@aryocg.com', 'sdas@aryocg.com'],
    subject: "TV Ad: New Tire Quote Request",
    text: `Name: ${data.name}\nPhone: ${data.phone}\nTire size: ${data.tireSize}`,
  });
  if (result.error) throw new Error("Quote email delivery failed");
  return result;
}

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
