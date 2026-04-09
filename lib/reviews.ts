export interface Review {
  id: string
  name: string
  city: string
  rating: number
  text: string
  source: 'google' | 'facebook'
  date: string
  service?: string
}

export const reviews: Review[] = [
  {
    id: '1',
    name: 'Mark Delgado',
    city: 'Allentown, PA',
    rating: 5,
    text: 'Mitri Brothers did an incredible job on our full kitchen remodel. The crew was professional, on time every day, and the craftsmanship exceeded our expectations. The project came in on budget — something rare in this industry. Will absolutely use them again for our master bath.',
    source: 'google',
    date: 'March 2024',
    service: 'Kitchen Remodel',
  },
  {
    id: '2',
    name: 'Sandra Kowalski',
    city: 'Bethlehem, PA',
    rating: 5,
    text: 'After the storm damage last fall, Mitri Brothers came out the very next morning for an emergency roof inspection. They handled everything — insurance documentation, repair, and cleanup. GAF certified crew, excellent communication throughout. My roof looks brand new.',
    source: 'google',
    date: 'November 2023',
    service: 'Emergency Roofing',
  },
  {
    id: '3',
    name: 'James Herrera',
    city: 'Emmaus, PA',
    rating: 5,
    text: "We hired Mitri Brothers for a basement finishing project — 1,400 square feet of unfinished space into a fully functional family room, gym, and home office. Outstanding work from start to finish. The team was respectful of our home and cleaned up every single day. Can't recommend them enough.",
    source: 'google',
    date: 'January 2024',
    service: 'Basement Finishing',
  },
  {
    id: '4',
    name: 'Teresa Maciejewski',
    city: 'Nazareth, PA',
    rating: 5,
    text: 'Professional, punctual, and genuinely caring about the quality of their work. Mitri Brothers handled our siding replacement and new Andersen windows — the house looks completely transformed. The women-owned business element resonated with me, and the team absolutely delivered.',
    source: 'facebook',
    date: 'February 2024',
    service: 'Siding & Windows',
  },
  {
    id: '5',
    name: 'Robert Vance',
    city: 'Northampton, PA',
    rating: 4,
    text: 'Had Mitri Brothers do our commercial office renovation in downtown Bethlehem. Tight timeline, complex project — they handled it without a hitch. Minor communication hiccup mid-project but they addressed it immediately. Solid contractor for commercial work in the Valley.',
    source: 'google',
    date: 'December 2023',
    service: 'Commercial Renovation',
  },
  {
    id: '6',
    name: 'Angela Ferretti',
    city: 'Center Valley, PA',
    rating: 5,
    text: 'From the first estimate to the final walkthrough, Mitri Brothers were exceptional. Our master bathroom is absolutely stunning — custom tile work, frameless shower, the works. They even noticed a plumbing issue that could have been a major problem and fixed it proactively. True professionals.',
    source: 'google',
    date: 'April 2024',
    service: 'Bathroom Renovation',
  },
]
