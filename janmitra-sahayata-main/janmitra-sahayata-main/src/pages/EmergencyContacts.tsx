import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Phone, MapPin, Search, Star, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

interface EmergencyContact {
  id: string;
  name: string;
  category: string;
  phone: string;
  description: string;
  state: string;
  district?: string;
  isEmergency: boolean;
  workingHours?: string;
}

const EmergencyContacts = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedState, setSelectedState] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [favorites, setFavorites] = useState<string[]>([]);
  const { toast } = useToast();

  const states = [
    "All States", "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
    "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
    "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram",
    "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana",
    "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal"
  ];

  const categories = [
    "all", "police", "ambulance", "fire", "women-helpline", "child-helpline",
    "cyber-crime", "legal-aid", "medical", "disaster", "railway", "highway"
  ];

  const emergencyContacts: EmergencyContact[] = [
    // National Emergency Numbers
    {
      id: "1",
      name: "Police Emergency",
      category: "police",
      phone: "100",
      description: "For immediate police assistance in emergencies",
      state: "All States",
      isEmergency: true,
      workingHours: "24/7"
    },
    {
      id: "2",
      name: "Ambulance",
      category: "ambulance",
      phone: "108",
      description: "Free ambulance service for medical emergencies",
      state: "All States",
      isEmergency: true,
      workingHours: "24/7"
    },
    {
      id: "3",
      name: "Fire Brigade",
      category: "fire",
      phone: "101",
      description: "Fire emergency and rescue services",
      state: "All States",
      isEmergency: true,
      workingHours: "24/7"
    },
    {
      id: "4",
      name: "Women Helpline",
      category: "women-helpline",
      phone: "181",
      description: "24/7 support for women in distress",
      state: "All States",
      isEmergency: true,
      workingHours: "24/7"
    },
    {
      id: "5",
      name: "Child Helpline",
      category: "child-helpline",
      phone: "1098",
      description: "For children in need of care and protection",
      state: "All States",
      isEmergency: true,
      workingHours: "24/7"
    },
    {
      id: "6",
      name: "Disaster Management",
      category: "disaster",
      phone: "112",
      description: "Single emergency number for all emergencies",
      state: "All States",
      isEmergency: true,
      workingHours: "24/7"
    },
    {
      id: "7",
      name: "Cyber Crime Helpline",
      category: "cyber-crime",
      phone: "1930",
      description: "Report cyber crimes and online fraud",
      state: "All States",
      isEmergency: false,
      workingHours: "24/7"
    },
    {
      id: "8",
      name: "Legal Aid",
      category: "legal-aid",
      phone: "1800-345-0050",
      description: "Free legal aid and advice services",
      state: "All States",
      isEmergency: false,
      workingHours: "Mon-Fri 9AM-6PM"
    },
    // State-specific contacts (sample)
    {
      id: "9",
      name: "Delhi Police Control Room",
      category: "police",
      phone: "011-23459999",
      description: "Delhi Police emergency control room",
      state: "Delhi",
      isEmergency: true,
      workingHours: "24/7"
    },
    {
      id: "10",
      name: "Mumbai Police Control Room",
      category: "police",
      phone: "022-22621888",
      description: "Mumbai Police emergency control room",
      state: "Maharashtra",
      district: "Mumbai",
      isEmergency: true,
      workingHours: "24/7"
    },
    {
      id: "11",
      name: "Kolkata Police Control Room",
      category: "police",
      phone: "033-23502350",
      description: "Kolkata Police emergency control room",
      state: "West Bengal",
      district: "Kolkata",
      isEmergency: true,
      workingHours: "24/7"
    },
    {
      id: "12",
      name: "Chennai Corporation Ambulance",
      category: "ambulance",
      phone: "044-1077",
      description: "Chennai emergency ambulance service",
      state: "Tamil Nadu",
      district: "Chennai",
      isEmergency: true,
      workingHours: "24/7"
    },
    {
      id: "13",
      name: "Bengaluru Traffic Police",
      category: "police",
      phone: "080-22943232",
      description: "Traffic police emergency in Bengaluru",
      state: "Karnataka",
      district: "Bengaluru",
      isEmergency: false,
      workingHours: "24/7"
    },
    {
      id: "14",
      name: "Highway Patrol (Maharashtra)",
      category: "highway",
      phone: "1033",
      description: "Highway emergency and breakdown services",
      state: "Maharashtra",
      isEmergency: true,
      workingHours: "24/7"
    },
    {
      id: "15",
      name: "Railway Enquiry & Emergency",
      category: "railway",
      phone: "139",
      description: "Indian Railways enquiry and emergency",
      state: "All States",
      isEmergency: false,
      workingHours: "24/7"
    }
  ];

  const filteredContacts = emergencyContacts.filter(contact => {
    const matchesSearch = contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         contact.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         contact.phone.includes(searchQuery);
    const matchesState = selectedState === "All States" || selectedState === "all" || contact.state === selectedState;
    const matchesCategory = selectedCategory === "all" || contact.category === selectedCategory;
    return matchesSearch && matchesState && matchesCategory;
  });

  const handleCall = (phone: string, name: string) => {
    window.open(`tel:${phone}`, '_self');
    toast({
      title: "Calling...",
      description: `Connecting to ${name}`
    });
  };

  const toggleFavorite = (contactId: string) => {
    setFavorites(prev =>
      prev.includes(contactId)
        ? prev.filter(id => id !== contactId)
        : [...prev, contactId]
    );
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      police: "bg-red-100 text-red-800",
      ambulance: "bg-blue-100 text-blue-800",
      fire: "bg-orange-100 text-orange-800",
      "women-helpline": "bg-pink-100 text-pink-800",
      "child-helpline": "bg-purple-100 text-purple-800",
      "cyber-crime": "bg-indigo-100 text-indigo-800",
      "legal-aid": "bg-green-100 text-green-800",
      medical: "bg-teal-100 text-teal-800",
      disaster: "bg-yellow-100 text-yellow-800",
      railway: "bg-gray-100 text-gray-800",
      highway: "bg-cyan-100 text-cyan-800"
    };
    return colors[category] || "bg-gray-100 text-gray-800";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-primary/5">
      {/* Header */}
      <header className="bg-card border-b border-border shadow-soft sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center gap-4">
          <Link to="/">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            <Phone className="h-6 w-6 text-destructive" />
            <h1 className="text-xl font-bold">Emergency Contacts</h1>
          </div>
        </header>

        {/* Search and Filters */}
        <div className="container mx-auto px-4 py-6 max-w-6xl">
          <Card className="p-6 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search contacts..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              <select
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
                className="px-3 py-2 border border-border rounded-lg bg-background"
              >
                {states.map(state => (
                  <option key={state} value={state}>{state}</option>
                ))}
              </select>

              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-3 py-2 border border-border rounded-lg bg-background"
              >
                <option value="all">All Categories</option>
                {categories.slice(1).map(cat => (
                  <option key={cat} value={cat}>
                    {cat.replace("-", " ").toUpperCase()}
                  </option>
                ))}
              </select>

              <Button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedState("all");
                  setSelectedCategory("all");
                }}
                variant="outline"
              >
                Clear Filters
              </Button>
            </div>
          </Card>

          {/* Emergency Banner */}
          <Card className="p-6 mb-6 bg-gradient-to-r from-red-50 to-red-100 border-red-200">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-red-500 flex items-center justify-center">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-red-800">Emergency Numbers</h3>
                <p className="text-red-700">Keep these numbers saved for immediate help</p>
              </div>
            </div>
          </Card>

          {/* Contacts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredContacts.map((contact) => (
              <Card key={contact.id} className={`p-6 hover:shadow-strong transition-smooth ${
                contact.isEmergency ? 'ring-2 ring-red-200 bg-red-50/50' : ''
              }`}>
                <div className="space-y-4">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-lg font-semibold">{contact.name}</h3>
                        {contact.isEmergency && (
                          <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full font-medium">
                            EMERGENCY
                          </span>
                        )}
                      </div>
                      <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${getCategoryColor(contact.category)}`}>
                        {contact.category.replace("-", " ").toUpperCase()}
                      </span>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => toggleFavorite(contact.id)}
                      className="text-muted-foreground hover:text-red-500"
                    >
                      <Heart className={`w-4 h-4 ${favorites.includes(contact.id) ? 'fill-current text-red-500' : ''}`} />
                    </Button>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground">{contact.description}</p>

                  {/* Location */}
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    <span>{contact.state}{contact.district ? `, ${contact.district}` : ''}</span>
                  </div>

                  {/* Working Hours */}
                  {contact.workingHours && (
                    <div className="text-sm text-muted-foreground">
                      <span className="font-medium">Hours:</span> {contact.workingHours}
                    </div>
                  )}

                  {/* Phone Number */}
                  <div className="flex items-center justify-between pt-2">
                    <div className="text-lg font-bold text-primary">{contact.phone}</div>
                    <Button
                      onClick={() => handleCall(contact.phone, contact.name)}
                      className="bg-green-600 hover:bg-green-700"
                    >
                      <Phone className="w-4 h-4 mr-2" />
                      Call
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* No Results */}
          {filteredContacts.length === 0 && (
            <Card className="p-12 text-center">
              <div className="space-y-4">
                <div className="w-16 h-16 mx-auto rounded-full bg-muted flex items-center justify-center">
                  <Search className="w-8 h-8 text-muted-foreground" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">No contacts found</h3>
                  <p className="text-muted-foreground">Try adjusting your search or filters</p>
                </div>
              </div>
            </Card>
          )}

          {/* Quick Actions */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="p-6 text-center hover:shadow-strong transition-smooth cursor-pointer">
              <Link to="/report" className="block">
                <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                  <Star className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Report Emergency</h3>
                <p className="text-sm text-muted-foreground">File an emergency report</p>
              </Link>
            </Card>

            <Card className="p-6 text-center hover:shadow-strong transition-smooth cursor-pointer">
              <Link to="/chat" className="block">
                <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-secondary/10 flex items-center justify-center">
                  <Phone className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="font-semibold mb-2">AI Assistant</h3>
                <p className="text-sm text-muted-foreground">Get instant help</p>
              </Link>
            </Card>

            <Card className="p-6 text-center hover:shadow-strong transition-smooth cursor-pointer">
              <Link to="/schemes" className="block">
                <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-accent/10 flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-semibold mb-2">Find Help Centers</h3>
                <p className="text-sm text-muted-foreground">Locate nearby assistance</p>
              </Link>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmergencyContacts;
