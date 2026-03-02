import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: NextRequest) {
    try {
        const smtpHost = process.env.SMTP_HOST;
        const smtpPort = parseInt(process.env.SMTP_PORT || '587');
        const smtpUser = process.env.SMTP_USER;
        const smtpPass = process.env.SMTP_PASS;
        const fromEmail = process.env.SMTP_FROM_EMAIL || 'noreply@zanotech.io';

        if (!smtpHost || !smtpUser || !smtpPass) {
            console.error('SMTP environment variables are not fully configured (SMTP_HOST, SMTP_USER, SMTP_PASS)');
            return NextResponse.json(
                { error: 'Email service is not configured.' },
                { status: 500 }
            );
        }

        const transporter = nodemailer.createTransport({
            host: smtpHost,
            port: smtpPort,
            secure: smtpPort === 465,
            auth: {
                user: smtpUser,
                pass: smtpPass,
            },
        });

        const formData = await request.formData();

        const name = formData.get('name') as string;
        const role = formData.get('role') as string;
        const email = formData.get('email') as string;
        const phone = formData.get('phone') as string;
        const coverLetter = formData.get('coverLetter') as string;
        const cvFile = formData.get('cv') as File | null;

        // Validate required fields
        if (!name || !role || !email) {
            return NextResponse.json(
                { error: 'Name, role, and email are required.' },
                { status: 400 }
            );
        }

        // Validate file size (max 10MB)
        if (cvFile && cvFile.size > 10 * 1024 * 1024) {
            return NextResponse.json(
                { error: 'CV file must be less than 10MB.' },
                { status: 400 }
            );
        }

        // Build email content
        const emailHtml = `
            <h2>New Job Application</h2>
            <table style="border-collapse: collapse; width: 100%; max-width: 600px;">
                <tr>
                    <td style="padding: 8px 12px; font-weight: bold; border: 1px solid #ddd;">Name</td>
                    <td style="padding: 8px 12px; border: 1px solid #ddd;">${name}</td>
                </tr>
                <tr>
                    <td style="padding: 8px 12px; font-weight: bold; border: 1px solid #ddd;">Role Applied For</td>
                    <td style="padding: 8px 12px; border: 1px solid #ddd;">${role}</td>
                </tr>
                <tr>
                    <td style="padding: 8px 12px; font-weight: bold; border: 1px solid #ddd;">Email</td>
                    <td style="padding: 8px 12px; border: 1px solid #ddd;"><a href="mailto:${email}">${email}</a></td>
                </tr>
                <tr>
                    <td style="padding: 8px 12px; font-weight: bold; border: 1px solid #ddd;">Phone</td>
                    <td style="padding: 8px 12px; border: 1px solid #ddd;">${phone || 'Not provided'}</td>
                </tr>
            </table>
            ${coverLetter ? `
            <h3 style="margin-top: 20px;">Cover Letter</h3>
            <div style="padding: 12px; background: #f9f9f9; border-radius: 6px; white-space: pre-wrap;">${coverLetter}</div>
            ` : ''}
        `;

        // Build attachments
        const attachments = [];
        if (cvFile) {
            const fileBuffer = Buffer.from(await cvFile.arrayBuffer());
            attachments.push({
                filename: cvFile.name,
                content: fileBuffer,
                contentType: cvFile.type || 'application/octet-stream',
            });
        }

        await transporter.sendMail({
            from: fromEmail,
            to: 'careers@zanotech.io',
            replyTo: email,
            subject: `New Application: ${role} - ${name}`,
            html: emailHtml,
            attachments,
        });

        return NextResponse.json({ message: 'Application submitted successfully!' });
    } catch (error) {
        console.error('Error sending application email:', error);
        return NextResponse.json(
            { error: 'Failed to submit application. Please try again later.' },
            { status: 500 }
        );
    }
}
