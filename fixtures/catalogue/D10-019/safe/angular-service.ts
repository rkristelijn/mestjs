// catalogue D10-019, safe form: a client-side service method called find() with no arguments is not a database query.
export class ProjectsComponent {
  projects$ = this.projectService.find();
  constructor(private projectService: ProjectService) {}
}
