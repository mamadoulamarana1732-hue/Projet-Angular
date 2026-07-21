export interface Episode {
  id: number;
  name: string;
  air_date: string;
  url: string;
  episode: string;
  characters: string[];
  created: string;
}

interface Origin {
  name: string;
  url: string;
}

interface Location {
  name: string;
  url: string;
}
