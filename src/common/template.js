/**
 * Common Email Templates Collection - Sigmaplex Technologies
 */

export default {
  /**
   * 1. ADMIN INQUIRY NOTIFICATION TEMPLATE
   * Jab user form submit kare, Admin ko ye alert mail jayega
   */
  adminContactNotification: (data) => {
    const { name, email, mobile, company, subject, service, budget, message } = data;
    const formattedDate = new Date().toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      dateStyle: 'full',
      timeStyle: 'medium'
    });

    const displayBudget = budget ? (budget.toString().startsWith('$') ? budget : `$${budget}`) : 'Not Specified';

    return {
      to: process.env.ADMIN_EMAIL || 'sigmaplextech@gmail.com',
      subject: `🚀 [New Lead] ${service || subject || 'Project Inquiry'} - ${name || 'Prospective Client'} (${displayBudget})`,
      html: `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>New Project Lead</title>
      </head>
      <body style="margin: 0; padding: 0; background-color: #0b1120; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; -webkit-font-smoothing: antialiased; color: #1e293b;">
        <table width="100%" border="0" cellpadding="0" cellspacing="0" style="background-color: #0b1120; padding: 30px 10px;">
          <tr>
            <td align="center">
              
              <!-- Main Container -->
              <table width="100%" border="0" cellpadding="0" cellspacing="0" style="max-width: 620px; background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 20px 40px rgba(0, 0, 0, 0.25);">
                
                <!-- Header Banner -->
                <tr>
                  <td style="background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0369a1 100%); padding: 32px 30px; text-align: left; border-bottom: 3px solid #f97316;">
                    <table width="100%" border="0" cellpadding="0" cellspacing="0">
                      <tr>
                        <td>
                          <span style="display: inline-block; background: rgba(249, 115, 22, 0.2); color: #fb923c; border: 1px solid rgba(249, 115, 22, 0.4); padding: 4px 12px; border-radius: 20px; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px;">
                            🔥 High Intent Lead
                          </span>
                          <h1 style="margin: 12px 0 6px 0; color: #ffffff; font-size: 24px; font-weight: 700; letter-spacing: -0.5px;">
                            New Project Requirement
                          </h1>
                          <p style="margin: 0; color: #94a3b8; font-size: 13px;">
                            Received on ${formattedDate} (IST)
                          </p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <!-- Content Area -->
                <tr>
                  <td style="padding: 28px 30px;">
                    
                    <!-- Quick Highlight Cards -->
                    <table width="100%" border="0" cellpadding="0" cellspacing="0" style="margin-bottom: 24px;">
                      <tr>
                        <td width="48%" style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 14px 16px;">
                          <div style="font-size: 11px; text-transform: uppercase; color: #64748b; font-weight: 700; letter-spacing: 0.5px; margin-bottom: 4px;">Service Target</div>
                          <div style="font-size: 15px; font-weight: 700; color: #0f172a;">${service || 'Custom Development'}</div>
                        </td>
                        <td width="4%"></td>
                        <td width="48%" style="background: #fff7ed; border: 1px solid #fed7aa; border-radius: 12px; padding: 14px 16px;">
                          <div style="font-size: 11px; text-transform: uppercase; color: #c2410c; font-weight: 700; letter-spacing: 0.5px; margin-bottom: 4px;">Budget Range</div>
                          <div style="font-size: 15px; font-weight: 700; color: #ea580c;">${displayBudget}</div>
                        </td>
                      </tr>
                    </table>

                    <!-- Lead Details Section -->
                    <table width="100%" border="0" cellpadding="0" cellspacing="0" style="border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; margin-bottom: 24px;">
                      <tr style="background-color: #f8fafc;">
                        <td colspan="2" style="padding: 12px 18px; border-bottom: 1px solid #e2e8f0; font-size: 13px; font-weight: 700; color: #334155; text-transform: uppercase; letter-spacing: 0.5px;">
                          Client & Contact Information
                        </td>
                      </tr>
                      <tr>
                        <td width="35%" style="padding: 11px 18px; border-bottom: 1px solid #f1f5f9; font-size: 13px; color: #64748b; font-weight: 600;">Full Name</td>
                        <td style="padding: 11px 18px; border-bottom: 1px solid #f1f5f9; font-size: 14px; color: #0f172a; font-weight: 600;">${name || 'N/A'}</td>
                      </tr>
                      <tr>
                        <td style="padding: 11px 18px; border-bottom: 1px solid #f1f5f9; font-size: 13px; color: #64748b; font-weight: 600;">Email Address</td>
                        <td style="padding: 11px 18px; border-bottom: 1px solid #f1f5f9; font-size: 14px; color: #2563eb; font-weight: 600;">
                          <a href="mailto:${email}" style="color: #2563eb; text-decoration: none;">${email || 'N/A'}</a>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding: 11px 18px; border-bottom: 1px solid #f1f5f9; font-size: 13px; color: #64748b; font-weight: 600;">Mobile / Phone</td>
                        <td style="padding: 11px 18px; border-bottom: 1px solid #f1f5f9; font-size: 14px; color: #0f172a; font-weight: 600;">
                          <a href="tel:${mobile}" style="color: #0f172a; text-decoration: none;">${mobile || 'N/A'}</a>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding: 11px 18px; border-bottom: 1px solid #f1f5f9; font-size: 13px; color: #64748b; font-weight: 600;">Company / Org</td>
                        <td style="padding: 11px 18px; border-bottom: 1px solid #f1f5f9; font-size: 14px; color: #0f172a; font-weight: 500;">${company || 'Not Specified'}</td>
                      </tr>
                      ${subject ? `
                      <tr>
                        <td style="padding: 11px 18px; font-size: 13px; color: #64748b; font-weight: 600;">Subject</td>
                        <td style="padding: 11px 18px; font-size: 14px; color: #0f172a; font-weight: 500;">${subject}</td>
                      </tr>
                      ` : ''}
                    </table>

                    <!-- Project Scope Box -->
                    <div style="margin-bottom: 26px;">
                      <div style="font-size: 13px; font-weight: 700; color: #334155; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 8px;">
                        Project Scope & Requirements:
                      </div>
                      <div style="background-color: #f8fafc; border-left: 4px solid #f97316; border-radius: 4px 8px 8px 4px; padding: 16px 18px; font-size: 14px; line-height: 1.6; color: #334155; white-space: pre-wrap; font-family: inherit;">
                        ${message ? message.replace(/\n/g, '<br/>') : '<em style="color: #94a3b8;">No additional details provided.</em>'}
                      </div>
                    </div>

                    <!-- Action Buttons -->
                    <table width="100%" border="0" cellpadding="0" cellspacing="0" style="margin-top: 15px;">
                      <tr>
                        <td align="center">
                          <a href="mailto:${email}?subject=Re: Project Inquiry at Sigmaplex Technologies (${encodeURIComponent(service || subject || 'Discussion')})" 
                             style="display: inline-block; background: #ea580c; color: #ffffff; font-weight: 600; font-size: 14px; text-decoration: none; padding: 13px 28px; border-radius: 8px; box-shadow: 0 4px 12px rgba(234, 88, 12, 0.35);">
                            ✉️ Reply to ${name ? name.split(' ')[0] : 'Client'}
                          </a>
                          ${mobile ? `
                          <a href="https://wa.me/${mobile.replace(/[^0-9]/g, '')}" target="_blank"
                             style="display: inline-block; margin-left: 10px; background: #22c55e; color: #ffffff; font-weight: 600; font-size: 14px; text-decoration: none; padding: 13px 22px; border-radius: 8px;">
                            💬 WhatsApp
                          </a>
                          ` : ''}
                        </td>
                      </tr>
                    </table>

                  </td>
                </tr>

                <!-- Footer -->
                <tr>
                  <td style="background-color: #0f172a; padding: 18px 24px; text-align: center; color: #64748b; font-size: 12px;">
                    <p style="margin: 0;">Sigmaplex Technologies Lead Management System &bull; Confidential</p>
                  </td>
                </tr>

              </table>
            </td>
          </tr>
        </table>
      </body>
      </html>
      `
    };
  },

  /**
   * 2. USER AUTO-REPLY TEMPLATE
   * User ko confirmation aur thank you ka stylish mail jayega
   */
  userAutoReply: (data) => {
    const { name, email, service, budget, subject, message } = data;
    const clientFirstName = name ? name.split(' ')[0] : 'Valued Client';
    const displayBudget = budget ? (budget.toString().startsWith('$') ? budget : `$${budget}`) : null;

    return {
      to: email,
      subject: `We've received your project inquiry! - Sigmaplex Technologies`,
      html: `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Thank You for Contacting Us</title>
      </head>
      <body style="margin: 0; padding: 0; background-color: #f1f5f9; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; -webkit-font-smoothing: antialiased; color: #1e293b;">
        <table width="100%" border="0" cellpadding="0" cellspacing="0" style="background-color: #f1f5f9; padding: 35px 12px;">
          <tr>
            <td align="center">
              
              <!-- Main Email Card -->
              <table width="100%" border="0" cellpadding="0" cellspacing="0" style="max-width: 600px; background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);">
                
                <!-- Hero Header -->
                <tr>
                  <td style="background: linear-gradient(135deg, #0f172a 0%, #1e3a8a 60%, #2563eb 100%); padding: 40px 35px; text-align: center; position: relative;">
                    <table width="100%" border="0" cellpadding="0" cellspacing="0">
                      <tr>
                        <td align="center">
                          <div style="display: inline-block; width: 52px; height: 52px; line-height: 52px; background: rgba(255, 255, 255, 0.15); border-radius: 50%; font-size: 26px; margin-bottom: 14px;">
                            🚀
                          </div>
                          <h1 style="margin: 0 0 10px 0; font-size: 24px; font-weight: 700; color: #ffffff; letter-spacing: -0.5px;">
                            Requirement Received!
                          </h1>
                          <p style="margin: 0; font-size: 15px; color: #cbd5e1; line-height: 1.5; max-width: 440px;">
                            Thank you for reaching out to <strong>Sigmaplex Technologies</strong>. A senior engineer has been assigned to your request.
                          </p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <!-- Content Body -->
                <tr>
                  <td style="padding: 35px 35px 25px 35px;">
                    
                    <p style="margin: 0 0 18px 0; font-size: 16px; color: #334155; line-height: 1.6;">
                      Hi <strong>${clientFirstName}</strong>,
                    </p>
                    <p style="margin: 0 0 24px 0; font-size: 15px; color: #475569; line-height: 1.6;">
                      We're excited about the opportunity to collaborate. We have successfully logged your project details and our technical team is currently reviewing your scope and requirements.
                    </p>

                    <!-- Summary Card -->
                    <table width="100%" border="0" cellpadding="0" cellspacing="0" style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; margin-bottom: 25px; overflow: hidden;">
                      <tr>
                        <td style="padding: 12px 18px; background: #f1f5f9; border-bottom: 1px solid #e2e8f0; font-size: 12px; font-weight: 700; color: #475569; text-transform: uppercase; letter-spacing: 0.5px;">
                          📋 Inquiry Overview
                        </td>
                      </tr>
                      <tr>
                        <td style="padding: 16px 18px;">
                          <table width="100%" border="0" cellpadding="0" cellspacing="0">
                            ${service ? `
                            <tr>
                              <td width="35%" style="padding: 6px 0; font-size: 13px; color: #64748b; font-weight: 600;">Interested Service:</td>
                              <td style="padding: 6px 0; font-size: 14px; color: #0f172a; font-weight: 700;">${service}</td>
                            </tr>
                            ` : ''}
                            ${displayBudget ? `
                            <tr>
                              <td width="35%" style="padding: 6px 0; font-size: 13px; color: #64748b; font-weight: 600;">Estimated Budget:</td>
                              <td style="padding: 6px 0; font-size: 14px; color: #ea580c; font-weight: 700;">${displayBudget}</td>
                            </tr>
                            ` : ''}
                            ${subject ? `
                            <tr>
                              <td width="35%" style="padding: 6px 0; font-size: 13px; color: #64748b; font-weight: 600;">Subject:</td>
                              <td style="padding: 6px 0; font-size: 14px; color: #0f172a; font-weight: 500;">${subject}</td>
                            </tr>
                            ` : ''}
                            ${message ? `
                            <tr>
                              <td colspan="2" style="padding-top: 10px;">
                                <div style="font-size: 12px; color: #64748b; font-weight: 600; margin-bottom: 4px;">Your Notes / Requirements:</div>
                                <div style="font-size: 13px; color: #334155; font-style: italic; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 10px 12px; line-height: 1.5;">
                                  "${message.length > 220 ? message.substring(0, 220) + '...' : message}"
                                </div>
                              </td>
                            </tr>
                            ` : ''}
                          </table>
                        </td>
                      </tr>
                    </table>

                    <!-- 3-Step Process -->
                    <div style="margin-bottom: 25px;">
                      <div style="font-size: 13px; font-weight: 700; color: #1e293b; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 12px;">
                        What Happens Next?
                      </div>

                      <table width="100%" border="0" cellpadding="0" cellspacing="0">
                        <tr>
                          <td width="32" valign="top" style="padding-bottom: 14px;">
                            <div style="width: 26px; height: 26px; border-radius: 50%; background: #eff6ff; color: #2563eb; text-align: center; line-height: 26px; font-weight: 700; font-size: 12px;">1</div>
                          </td>
                          <td valign="top" style="padding-left: 10px; padding-bottom: 14px;">
                            <div style="font-size: 14px; font-weight: 600; color: #1e293b;">Technical Assessment</div>
                            <div style="font-size: 13px; color: #64748b;">Our solutions architect evaluates your tech stack and scope.</div>
                          </td>
                        </tr>
                        <tr>
                          <td width="32" valign="top" style="padding-bottom: 14px;">
                            <div style="width: 26px; height: 26px; border-radius: 50%; background: #eff6ff; color: #2563eb; text-align: center; line-height: 26px; font-weight: 700; font-size: 12px;">2</div>
                          </td>
                          <td valign="top" style="padding-left: 10px; padding-bottom: 14px;">
                            <div style="font-size: 14px; font-weight: 600; color: #1e293b;">Direct Outreach (within 24 hrs)</div>
                            <div style="font-size: 13px; color: #64748b;">We'll reach out via email or phone to coordinate next steps.</div>
                          </td>
                        </tr>
                        <tr>
                          <td width="32" valign="top">
                            <div style="width: 26px; height: 26px; border-radius: 50%; background: #eff6ff; color: #2563eb; text-align: center; line-height: 26px; font-weight: 700; font-size: 12px;">3</div>
                          </td>
                          <td valign="top" style="padding-left: 10px;">
                            <div style="font-size: 14px; font-weight: 600; color: #1e293b;">Strict NDA & Privacy</div>
                            <div style="font-size: 13px; color: #64748b;">Your idea and data are 100% confidential. Bilateral NDAs available upon request.</div>
                          </td>
                        </tr>
                      </table>
                    </div>

                    <!-- Trust / Confidentiality Pill -->
                    <div style="background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 8px; padding: 12px 16px; margin-bottom: 24px; text-align: center;">
                      <span style="font-size: 13px; color: #166534; font-weight: 600;">
                        🛡️ 100% IP Confidentiality Guaranteed &bull; Enterprise Grade Security
                      </span>
                    </div>

                    <!-- Signoff -->
                    <div style="border-top: 1px solid #e2e8f0; padding-top: 20px; font-size: 14px; color: #475569; line-height: 1.5;">
                      Warm regards,<br/>
                      <strong style="color: #0f172a;">Engineering & Solutions Team</strong><br/>
                      <span style="color: #64748b; font-size: 13px;">Sigmaplex Technologies</span>
                    </div>

                  </td>
                </tr>

                <!-- Footer -->
                <tr>
                  <td style="background-color: #0f172a; padding: 24px 30px; text-align: center; color: #94a3b8; font-size: 12px; line-height: 1.6;">
                    <p style="margin: 0 0 6px 0; color: #cbd5e1; font-weight: 600;">Sigmaplex Technologies</p>
                    <p style="margin: 0 0 8px 0;">Transforming Ideas into Robust Digital Solutions</p>
                    <p style="margin: 0; color: #64748b;">
                      Have urgent queries? Mail us directly at 
                      <a href="mailto:sigmaplextech@gmail.com" style="color: #38bdf8; text-decoration: none;">sigmaplextech@gmail.com</a>
                    </p>
                  </td>
                </tr>

              </table>
            </td>
          </tr>
        </table>
      </body>
      </html>
      `
    };
  }
};
