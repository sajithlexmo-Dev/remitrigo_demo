// Stock photos and video used across the site.
//
// All from Pexels (https://www.pexels.com/license/): free for commercial use, no attribution required.
// The people shown are models, not Remitrigo staff. Replace the people/office shots with real
// photos of the team when they are available (see UI-IMPROVEMENTS.md).
//
// Images go through next/image (allowed in next.config.ts → images.remotePatterns), so visitors
// get resized, modern-format copies served from this site.

const PHOTO_QUERY = "?auto=compress&cs=tinysrgb&w=1920";

export type Photo = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Pexels page, for the record */
  source: string;
};

function pexels(id: number, alt: string, width = 1920, height = 1280): Photo {
  return {
    src: `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg${PHOTO_QUERY}`,
    alt,
    width,
    height,
    source: `https://www.pexels.com/photo/${id}/`,
  };
}

export const photos = {
  // Building sites
  framingTwoStorey: pexels(39367476, "Timber frame of a new two-storey house under construction against a blue sky"),
  framingNewHome: pexels(40711693, "Timber framing of a new home going up on a residential building site"),
  framingStreet: pexels(33043393, "A street of new homes at the timber-frame stage"),
  plansOnSite: pexels(8961260, "Two builders in hi-vis discussing plans on a building site"),
  siteChat: pexels(8961030, "Site supervisor and engineer in hard hats talking on a building site"),
  frameWorker: pexels(17410721, "Tradie standing on a timber frame, checking a device"),
  renovationTablet: pexels(8961343, "Two tradies inside a renovation reviewing plans on a tablet"),

  // Services
  estimating: pexels(9052461, "Hands working over an architectural floor plan"),
  contracts: pexels(5387258, "Close-up of a contract being signed on a desk"),
  marketing: pexels(7970815, "Laptop showing a social media marketing plan on an office desk"),
  projectManagement: pexels(8961008, "Engineer in a hard hat checking a tablet on a construction site"),
  accounting: pexels(8296977, "Accountant working through paperwork with a calculator"),

  // Office and teamwork
  teamDesk: pexels(7698800, "A team working together at a laptop, reviewing charts"),
  teamMeeting: pexels(4872026, "Colleagues discussing work in a bright office"),
  teamPlanning: pexels(7710185, "Colleagues planning together around a laptop"),
  phoneAndLaptop: pexels(5077393, "Person on a phone call while working at a laptop"),
};

export type PhotoName = keyof typeof photos;

/** Aerial clip of a crew framing a timber house. Pexels video 31025079. */
export const heroVideo = {
  // 960×540 (~10 MB): it sits under a dark overlay, so a higher resolution would only add weight
  src: "https://videos.pexels.com/video-files/31025079/13261758_960_540_24fps.mp4",
  poster: {
    src: `https://images.pexels.com/videos/31025079/pexels-photo-31025079.jpeg${PHOTO_QUERY}`,
    alt: "Aerial view of a crew building the timber frame of a house",
    width: 1920,
    height: 1080,
  },
  source: "https://www.pexels.com/video/31025079/",
};
