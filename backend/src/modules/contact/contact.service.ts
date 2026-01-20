import { Injectable, Logger } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import * as nodemailer from "nodemailer";
import { ContactDto } from "./dto/contact.dto";

@Injectable()
export class ContactService {
  private readonly logger = new Logger(ContactService.name);
  private transporter: nodemailer.Transporter;

  constructor(private configService: ConfigService) {
    const emailConfig = this.configService.get("email");

    const hasRealCredentials =
      emailConfig.auth.user &&
      emailConfig.auth.pass &&
      !emailConfig.auth.user.includes("your-email") &&
      !emailConfig.auth.pass.includes("your-app-password");

    // Create transporter only if real email credentials are configured
    if (hasRealCredentials) {
      this.transporter = nodemailer.createTransport({
        host: emailConfig.host,
        port: emailConfig.port,
        secure: emailConfig.secure,
        auth: emailConfig.auth,
      });
    } else {
      this.logger.warn(
        "Email credentials not configured or using placeholders. Emails will be logged to console instead of sent.",
      );
    }
  }

  async sendEmail(contactDto: ContactDto): Promise<void> {
    const { name, email, message } = contactDto;
    const emailConfig = this.configService.get("email");

    const mailOptions = {
      from: emailConfig.from,
      to: emailConfig.to,
      subject: `Portfolio Contact: Message from ${name}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, "<br>")}</p>
      `,
      replyTo: email,
    };

    try {
      if (this.transporter) {
        await this.transporter.sendMail(mailOptions);
        this.logger.log(`Email sent successfully to ${emailConfig.to}`);
      } else {
        // Log the email content if transporter is not configured
        this.logger.log("Email would be sent with the following content:");
        this.logger.log(JSON.stringify(mailOptions, null, 2));
      }
    } catch (error) {
      this.logger.error("Failed to send email", error);
      throw new Error("Failed to send message. Please try again later.");
    }
  }
}
