// Concept images are design references, with no claimed project address or client.
export const projectsData = [
  ["residential", "kitchen", "Olive and walnut kitchen", "An island with timber stools facing olive cabinets and a garden window", "A breakfast counter leaves the worktop free for cooking. Allow room behind the stools for people to pass.", "modular-kitchen"],
  ["panels", "tv-wall", "Stone-effect TV wall", "Wall-mounted television with a pale stone surround and low drawers", "A wide panel frames the screen. Plan a route for wiring and leave access to the sockets behind the console.", "tv-unit-design"],
  ["gates", "cnc-gate", "Patterned entrance gate", "Dark patterned gate with timber-effect slats and garden lights", "Combine cut metal and solid sections to control how much of the driveway is visible from the road.", "cnc-cut-gates"],
  ["railings", "stair-glass", "Open staircase", "Timber steps and clear glass panels beside a white wall", "Clear panels let light reach the lower floor. Check the fixing points and handrail design before ordering glass.", "glass-railings"],
  ["exterior", "facade", "Two-tone shopfront", "Commercial front with pale cladding and a dark band above full-height windows", "A continuous band above the glazing leaves room for a sign. Coordinate panel joints with window frames.", "exterior-wall-cladding"],
  ["commercial", "office", "Office with glazed cabins", "Workstations beside glass meeting rooms with dark frames", "Glass walls keep the central aisle bright. Add privacy film where seated staff need screening.", "office-interior"],
  ["residential", "wardrobe", "Walk-in wardrobe", "Warmly lit shelves and hanging rails next to a bedroom", "Mix short and long hanging space with drawers and shelves for bags. Plan lights before fitting the boards.", "custom-furniture"],
  ["railings", "balcony", "Glass terrace railing", "An outdoor seating area overlooking the city through glass panels", "Plan the railing and drainage together so that floor outlets can still be cleaned after installation.", "balcony-railings"]
].map(([category, image, title, alt, description, service]) => ({
  category, image: `/images/projects/project-${image}.webp`, title, alt, description, relatedSlug: service + "-ayodhya"
}));
