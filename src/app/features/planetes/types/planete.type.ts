export interface Planete {
  id: number;
  name: string;
  type: string;
  location: Location;
  image: string;
  episode: string[];
  url: string;
}

interface Origin {
  name: string;
  url: string;
}

interface Location {
  name: string;
  url: string;
}

