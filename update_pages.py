import re

with open('src/routes/events.tsx', 'r') as f:
    events_code = f.read()

with open('src/routes/observation.tsx', 'r') as f:
    obs_code = f.read()

# 1. Extract the 5 event objects and their imports from events.tsx
# The imports to remove from events and add to observation:
imports_regex = r"// Workshop Images \(Malawi\).*?// Itam PVC Drive Images\n(?:import [^\n]+\n)+"
imports_match = re.search(imports_regex, events_code, flags=re.DOTALL)
if imports_match:
    imports_to_move = imports_match.group(0)
    events_code = events_code.replace(imports_to_move, "")

# The 5 objects
obj1_regex = r"  \{\n    id: \"malawi-workshop\".*?    gallery: \[wk1.*?],\n  \},"
obj2_regex = r"  \{\n    id: \"malawi-election-day\".*?    gallery: \[ed1.*?],\n  \},"
obj3_regex = r"  \{\n    id: \"owerri-sensitization\".*?    gallery: \[ow1.*?],\n  \},"
obj4_regex = r"  \{\n    id: \"shagari-sensitization\".*?    gallery: \[sh1.*?],\n  \},"
obj5_regex = r"  \{\n    id: \"itam-pvc-drive\".*?    gallery: \[it1.*?],\n  \},"

objs = []
for r in [obj1_regex, obj2_regex, obj3_regex, obj4_regex, obj5_regex]:
    m = re.search(r, events_code, flags=re.DOTALL)
    if m:
        objs.append(m.group(0))
        events_code = events_code.replace(m.group(0), "")

# Remove EventCard from events.tsx
event_card_regex = r"function EventCard\(.*?\n\}\n"
ec_match = re.search(event_card_regex, events_code, flags=re.DOTALL)
if ec_match:
    events_code = events_code.replace(ec_match.group(0), "")

# Add EventCard import to events.tsx
events_code = events_code.replace('import { EventCarousel } from "@/components/event-carousel";', 
                                  'import { EventCarousel } from "@/components/event-carousel";\nimport { EventCard } from "@/components/EventCard";')

# 2. Add to observation.tsx
# Add imports
obs_code = obs_code.replace('import { FileText, ShieldCheck, Vote, Download, PlayCircle } from "lucide-react";', 
                            'import { FileText, ShieldCheck, Vote, Download, PlayCircle } from "lucide-react";\nimport { EventCard } from "@/components/EventCard";\n' + imports_to_move)

# Add OBSERVATION_EVENTS_DATA array before ObservationPage
events_data_str = "const OBSERVATION_EVENTS_DATA = [\n" + "\n".join(objs) + "\n];\n\nfunction ObservationPage() {"
obs_code = obs_code.replace("function ObservationPage() {", events_data_str)

# Add the UI section at the bottom before the closing tag of the main container
ui_section = """
      {/* Observation Field Work Section */}
      <section className="py-24 bg-secondary border-t border-border/50">
        <div className="container-pa">
          <div className="mb-16 text-center max-w-3xl mx-auto">
            <h2 className="text-4xl font-display text-primary">Sensitization & Field Operations</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Explore our grassroots initiatives, PVC drives, and direct election observation activities across the continent.
            </p>
          </div>
          
          <div className="max-w-5xl mx-auto flex flex-col gap-8">
            {OBSERVATION_EVENTS_DATA.map((event, index) => (
              <EventCard key={event.id} event={event} index={index} />
            ))}
          </div>
        </div>
      </section>
"""

# Insert before observation documents section (which is also bg-secondary) or after media coverage
obs_code = obs_code.replace("      {/* Observation Documents Section */}", ui_section + "\n      {/* Observation Documents Section */}")

with open('src/routes/events.tsx', 'w') as f:
    f.write(events_code)

with open('src/routes/observation.tsx', 'w') as f:
    f.write(obs_code)

print("Migration successful")
