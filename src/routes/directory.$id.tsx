import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Mail, Phone, MapPin } from "lucide-react";
import { representatives } from "./directory";

export const Route = createFileRoute("/directory/$id")({
  component: ProfilePage,
});

function ProfilePage() {
  const { id } = Route.useParams();
  const rep = representatives.find((r) => r.id === id);

  if (!rep) {
    return (
      <div className="pt-32 pb-16 min-h-screen text-center">
        <h1 className="text-3xl font-bold mb-4">Profile Not Found</h1>
        <Link to="/directory" className="text-gold hover:underline flex items-center justify-center gap-2">
          <ArrowLeft className="h-4 w-4" /> Back to Directory
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-16 min-h-[80vh]">
      <div className="container-pa max-w-4xl">
        <Link to="/directory" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors">
          <ArrowLeft className="h-4 w-4" /> Back to Directory
        </Link>

        <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-lg">
          <div className="md:flex">
            <div className="md:w-1/3 bg-muted">
              <img 
                src={rep.image} 
                alt={rep.name} 
                className="w-full h-full object-cover aspect-square md:aspect-auto"
              />
            </div>
            <div className="p-8 md:w-2/3 flex flex-col justify-center">
              <div className="mb-2">
                <span className="inline-block bg-gold/10 text-gold-foreground font-semibold px-3 py-1 rounded-full text-xs mb-3">
                  {rep.role}
                </span>
                <h1 className="text-3xl font-bold mb-2">{rep.name}</h1>
                <div className="flex items-center gap-2 text-muted-foreground font-medium">
                  <MapPin className="h-5 w-5" />
                  <span>{rep.country}, {rep.region}</span>
                </div>
              </div>

              <div className="h-px bg-border my-6"></div>

              <div className="mb-8">
                <h2 className="text-lg font-semibold mb-3">About</h2>
                <p className="text-muted-foreground leading-relaxed">
                  {rep.bio}
                </p>
              </div>

              <div className="space-y-3">
                <h2 className="text-lg font-semibold mb-3">Contact</h2>
                <div className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                  <Mail className="h-5 w-5 text-gold" />
                  <span>{rep.email}</span>
                </div>
                <div className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                  <Phone className="h-5 w-5 text-gold" />
                  <span>{rep.phone}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
