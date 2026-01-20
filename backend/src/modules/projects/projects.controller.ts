import { Controller, Get } from "@nestjs/common";
import { ApiTags, ApiOperation, ApiResponse } from "@nestjs/swagger";
import { ProjectsService } from "./projects.service";

@ApiTags("projects")
@Controller("api/projects")
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Get()
  @ApiOperation({ summary: "Get all projects" })
  @ApiResponse({ status: 200, description: "Returns all projects" })
  findAll() {
    return this.projectsService.findAll();
  }
}
