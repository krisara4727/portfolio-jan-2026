import { Controller, Post, Body, HttpCode, HttpStatus } from "@nestjs/common";
import { ApiTags, ApiOperation, ApiResponse } from "@nestjs/swagger";
import { ContactService } from "./contact.service";
import { ContactDto } from "./dto/contact.dto";

@ApiTags("contact")
@Controller("api/contact")
export class ContactController {
  constructor(private readonly contactService: ContactService) {}

  @Post()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: "Send contact form message" })
  @ApiResponse({ status: 200, description: "Message sent successfully" })
  @ApiResponse({ status: 400, description: "Bad request" })
  @ApiResponse({ status: 429, description: "Too many requests" })
  async sendMessage(@Body() contactDto: ContactDto) {
    await this.contactService.sendEmail(contactDto);
    return {
      success: true,
      message: "Message sent successfully",
    };
  }
}
