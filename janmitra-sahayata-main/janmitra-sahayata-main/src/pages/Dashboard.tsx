import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, AlertCircle, TrendingUp, MapPin, Filter } from "lucide-react";
import { Link } from "react-router-dom";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from "recharts";

const Dashboard = () => {
  // Mock data for charts
  const issueCategories = [
    { name: "Land Dispute", value: 32, color: "#FF9933" },
    { name: "Corruption", value: 28, color: "#138808" },
    { name: "Harassment", value: 18, color: "#000080" },
    { name: "Wage Theft", value: 12, color: "#F59E0B" },
    { name: "Other", value: 10, color: "#8B5CF6" },
  ];

  const regionData = [
    { region: "Uttar Pradesh", reports: 45 },
    { region: "Bihar", reports: 38 },
    { region: "Madhya Pradesh", reports: 32 },
    { region: "Rajasthan", reports: 28 },
    { region: "West Bengal", reports: 25 },
    { region: "Others", reports: 52 },
  ];

  const urgentReports = [
    {
      id: "JM-ABC123",
      type: "Police Misconduct",
      region: "Bihar",
      urgency: "Critical",
      date: "2 hours ago",
    },
    {
      id: "JM-DEF456",
      type: "Child Labor",
      region: "Uttar Pradesh",
      urgency: "High",
      date: "5 hours ago",
    },
    {
      id: "JM-GHI789",
      type: "Land Dispute",
      region: "Maharashtra",
      urgency: "High",
      date: "8 hours ago",
    },
    {
      id: "JM-JKL012",
      type: "Gender Discrimination",
      region: "Tamil Nadu",
      urgency: "Medium",
      date: "12 hours ago",
    },
  ];

  const stats = [
    { label: "Total Reports", value: "220", trend: "+12%", color: "text-primary" },
    { label: "Resolved", value: "156", trend: "+8%", color: "text-secondary" },
    { label: "Pending", value: "48", trend: "-5%", color: "text-warning" },
    { label: "Critical", value: "16", trend: "+3%", color: "text-destructive" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-primary/5">
      {/* Header */}
      <header className="bg-card border-b border-border shadow-soft sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link to="/">
                <Button variant="ghost" size="icon">
                  <ArrowLeft className="h-5 w-5" />
                </Button>
              </Link>
              <div className="flex items-center gap-2">
                <TrendingUp className="h-6 w-6 text-accent" />
                <h1 className="text-xl font-bold">Authority Dashboard</h1>
              </div>
            </div>
            
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="space-y-6">
          {/* Stats Overview */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, index) => (
              <Card 
                key={index}
                className="p-6 shadow-soft animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
                <div className="flex items-center gap-1 mt-2">
                  <TrendingUp className="h-3 w-3 text-secondary" />
                  <p className="text-xs text-secondary">{stat.trend} this month</p>
                </div>
              </Card>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Issue Categories Chart */}
            <Card className="p-6 shadow-soft animate-slide-up">
              <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-primary" />
                Issue Categories
              </h2>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={issueCategories}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {issueCategories.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="mt-4 grid grid-cols-2 gap-2">
                {issueCategories.map((cat, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: cat.color }}></div>
                    <span className="text-xs text-muted-foreground">{cat.name}</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Regional Distribution Chart */}
            <Card className="p-6 shadow-soft animate-slide-up" style={{ animationDelay: "100ms" }}>
              <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                <MapPin className="h-5 w-5 text-accent" />
                Regional Distribution
              </h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={regionData}>
                  <XAxis dataKey="region" tick={{ fontSize: 11 }} angle={-45} textAnchor="end" height={80} />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="reports" fill="#FF9933" />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </div>

          {/* Urgent Reports Table */}
          <Card className="p-6 shadow-soft animate-slide-up" style={{ animationDelay: "200ms" }}>
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-destructive" />
              Urgent Reports
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">Report ID</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">Type</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">Region</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">Urgency</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">Time</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {urgentReports.map((report) => (
                    <tr key={report.id} className="border-b border-border hover:bg-muted/50 transition-smooth">
                      <td className="py-3 px-4 text-sm font-medium">{report.id}</td>
                      <td className="py-3 px-4 text-sm">{report.type}</td>
                      <td className="py-3 px-4 text-sm">{report.region}</td>
                      <td className="py-3 px-4">
                        <span
                          className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${
                            report.urgency === "Critical"
                              ? "bg-destructive/10 text-destructive"
                              : report.urgency === "High"
                              ? "bg-warning/10 text-warning"
                              : "bg-accent/10 text-accent"
                          }`}
                        >
                          {report.urgency}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm text-muted-foreground">{report.date}</td>
                      <td className="py-3 px-4">
                        <Button size="sm" variant="outline">
                          Review
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
