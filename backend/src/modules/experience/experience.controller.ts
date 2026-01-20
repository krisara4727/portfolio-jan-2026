import { Controller, Get } from "@nestjs/common";
import { ApiTags, ApiOperation, ApiResponse } from "@nestjs/swagger";
import { ExperienceService } from "./experience.service";

@ApiTags("experience")
@Controller("api/experience")
export class ExperienceController {
  constructor(private readonly experienceService: ExperienceService) {}

  @Get()
  @ApiOperation({ summary: "Get work experience" })
  @ApiResponse({ status: 200, description: "Returns work experience" })
  findAll() {
    return this.experienceService.findAll();
  }
}
