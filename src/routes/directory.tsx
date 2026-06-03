import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Search, MapPin } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export const Route = createFileRoute("/directory")({
  component: DirectoryPage,
});

export const representatives = [
  {
    id: "1",
    name: "Amina Mohammed",
    role: "Country Representative",
    country: "Nigeria",
    region: "West Africa",
    image: "https://i.pravatar.cc/300?u=amina",
    bio: "Amina has been instrumental in organizing grassroots campaigns for women's empowerment in West Africa.",
    email: "amina.m@pawp.org",
    phone: "+234 800 000 0000"
  },
  {
    id: "2",
    name: "Fatoumata Kaba",
    role: "Regional Ambassador",
    country: "Senegal",
    region: "West Africa",
    image: "https://i.pravatar.cc/300?u=fatou",
    bio: "Advocating for educational reforms and scholarships for young girls in Senegal and neighboring countries.",
    email: "fatoumata.k@pawp.org",
    phone: "+221 700 000 000"
  },
  {
    id: "3",
    name: "Wangari Njoroge",
    role: "Country Representative",
    country: "Kenya",
    region: "East Africa",
    image: "https://i.pravatar.cc/300?u=wangari",
    bio: "Leading initiatives in maternal health and environmental sustainability across rural Kenya.",
    email: "wangari.n@pawp.org",
    phone: "+254 700 000 000"
  },
  {
    id: "4",
    name: "Grace Phiri",
    role: "Regional Ambassador",
    country: "Zambia",
    region: "Southern Africa",
    image: "https://i.pravatar.cc/300?u=grace",
    bio: "Championing women in leadership and political participation in the Southern African region.",
    email: "grace.p@pawp.org",
    phone: "+260 900 000 000"
  },
  {
    id: "5",
    name: "Nadia Benali",
    role: "Country Representative",
    country: "Morocco",
    region: "North Africa",
    image: "https://i.pravatar.cc/300?u=nadia",
    bio: "Promoting economic independence for women through microfinance and entrepreneurship training.",
    email: "nadia.b@pawp.org",
    phone: "+212 600 000 000"
  },
];

const regions = ["All Regions", "West Africa", "East Africa", "Southern Africa", "North Africa", "Central Africa"];

function DirectoryPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("All Regions");

  const filteredReps = representatives.filter((rep) => {
    const matchesSearch = rep.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          rep.country.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRegion = selectedRegion === "All Regions" || rep.region === selectedRegion;
    return matchesSearch && matchesRegion;
  });

  return (
    <div className="pt-28 pb-16 min-h-screen">
      <div className="container-pa">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Our Representatives & Ambassadors</h1>
          <p className="text-muted-foreground text-lg">
            Discover the dedicated women leading our initiatives across the African continent.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 mb-10 max-w-4xl mx-auto">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by name or country..."
              className="pl-9 h-12 rounded-full border-muted-foreground/30 focus-visible:ring-gold"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="w-full md:w-64">
            <Select value={selectedRegion} onValueChange={setSelectedRegion}>
              <SelectTrigger className="h-12 rounded-full border-muted-foreground/30 focus:ring-gold">
                <SelectValue placeholder="Select Region" />
              </SelectTrigger>
              <SelectContent>
                {regions.map((region) => (
                  <SelectItem key={region} value={region}>
                    {region}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {filteredReps.length > 0 ? (
            filteredReps.map((rep) => (
              <Link 
                key={rep.id} 
                to={`/directory/${rep.id}`}
                className="group rounded-2xl border border-border bg-card overflow-hidden hover:shadow-xl transition-all duration-300"
              >
                <div className="aspect-square w-full overflow-hidden bg-muted">
                  <img 
                    src={rep.image} 
                    alt={rep.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-1 group-hover:text-gold transition-colors">{rep.name}</h3>
                  <p className="text-gold font-medium mb-3 text-sm">{rep.role}</p>
                  <div className="flex items-center gap-2 text-muted-foreground text-sm">
                    <MapPin className="h-4 w-4" />
                    <span>{rep.country}, {rep.region}</span>
                  </div>
                </div>
              </Link>
            ))
          ) : (
            <div className="col-span-full py-12 text-center text-muted-foreground">
              No representatives found matching your search criteria.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
