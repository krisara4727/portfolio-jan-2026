import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { ContactModule } from "./modules/contact/contact.module";
import { ProjectsModule } from "./modules/projects/projects.module";
import { ExperienceModule } from "./modules/experience/experience.module";
import configuration from "./config/configuration";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
    }),
    ContactModule,
    ProjectsModule,
    ExperienceModule,
  ],
})
export class AppModule {}
