import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { mockReports, categoryColors, Report } from "../lib/mock-data";
import { MapPin, Layers, ToggleLeft, ToggleRight } from "lucide-react";

export function MapView() {
  const [isHeatmapMode, setIsHeatmapMode] = useState(false);
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new': return 'bg-red-500';
      case 'acknowledged': return 'bg-yellow-500';
      case 'in-progress': return 'bg-blue-500';
      case 'resolved': return 'bg-green-500';
      case 'closed': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  const getPrioritySize = (priority: string) => {
    switch (priority) {
      case 'critical': return 'w-6 h-6';
      case 'high': return 'w-5 h-5';
      case 'medium': return 'w-4 h-4';
      case 'low': return 'w-3 h-3';
      default: return 'w-4 h-4';
    }
  };

  return (
    <Card className="h-[600px]">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <MapPin className="w-5 h-5" />
            Live Report Map
          </CardTitle>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-sm">Pin View</span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsHeatmapMode(!isHeatmapMode)}
                className="p-1 h-auto"
              >
                {isHeatmapMode ? (
                  <ToggleRight className="w-6 h-6 text-blue-600" />
                ) : (
                  <ToggleLeft className="w-6 h-6 text-gray-400" />
                )}
              </Button>
              <span className="text-sm">Heatmap</span>
            </div>
            <Button variant="outline" size="sm">
              <Layers className="w-4 h-4 mr-2" />
              Layers
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0 h-[500px] relative bg-gray-100 overflow-hidden">
        {/* Simulated Map Background */}
        <div 
          className="absolute inset-0 bg-gradient-to-br from-blue-50 to-green-50"
          style={{
            backgroundImage: `
              radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.1) 0%, transparent 50%),
              radial-gradient(circle at 80% 20%, rgba(16, 185, 129, 0.1) 0%, transparent 50%),
              radial-gradient(circle at 40% 80%, rgba(245, 158, 11, 0.1) 0%, transparent 50%)
            `,
          }}
        />
        
        {/* Street Grid Overlay */}
        <svg className="absolute inset-0 w-full h-full opacity-20">
          {Array.from({ length: 10 }).map((_, i) => (
            <line
              key={`v-${i}`}
              x1={`${(i + 1) * 10}%`}
              y1="0%"
              x2={`${(i + 1) * 10}%`}
              y2="100%"
              stroke="#94a3b8"
              strokeWidth="1"
            />
          ))}
          {Array.from({ length: 8 }).map((_, i) => (
            <line
              key={`h-${i}`}
              x1="0%"
              y1={`${(i + 1) * 12.5}%`}
              x2="100%"
              y2={`${(i + 1) * 12.5}%`}
              stroke="#94a3b8"
              strokeWidth="1"
            />
          ))}
        </svg>

        {/* Report Pins */}
        {!isHeatmapMode && mockReports.map((report, index) => {
          const categoryColor = categoryColors[report.category];
          return (
            <div
              key={report.id}
              className={`absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 ${getPrioritySize(report.priority)} rounded-full border-2 border-white shadow-lg hover:scale-110 transition-transform`}
              style={{
                backgroundColor: categoryColor,
                left: `${25 + (index % 4) * 20}%`,
                top: `${20 + Math.floor(index / 4) * 25}%`,
              }}
              onClick={() => setSelectedReport(report)}
            >
              <div className={`w-2 h-2 rounded-full ${getStatusColor(report.status)} absolute top-0 right-0 border border-white`} />
            </div>
          );
        })}

        {/* Heatmap Overlay */}
        {isHeatmapMode && (
          <div className="absolute inset-0">
            {mockReports.map((report, index) => (
              <div
                key={report.id}
                className="absolute rounded-full opacity-60"
                style={{
                  background: `radial-gradient(circle, ${categoryColors[report.category]}40 0%, transparent 70%)`,
                  width: report.priority === 'critical' ? '120px' : report.priority === 'high' ? '100px' : '80px',
                  height: report.priority === 'critical' ? '120px' : report.priority === 'high' ? '100px' : '80px',
                  left: `${25 + (index % 4) * 20}%`,
                  top: `${20 + Math.floor(index / 4) * 25}%`,
                  transform: 'translate(-50%, -50%)',
                }}
              />
            ))}
          </div>
        )}

        {/* Legend */}
        <div className="absolute bottom-4 left-4 bg-white p-4 rounded-lg shadow-lg">
          <h4 className="font-medium mb-2">Categories</h4>
          <div className="space-y-1">
            {Object.entries(categoryColors).map(([category, color]) => (
              <div key={category} className="flex items-center gap-2 text-sm">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: color }}
                />
                <span className="capitalize">{category.replace('-', ' ')}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Selected Report Popup */}
        {selectedReport && (
          <div className="absolute top-4 right-4 bg-white p-4 rounded-lg shadow-xl max-w-sm">
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-medium">{selectedReport.title}</h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedReport(null)}
                className="h-6 w-6 p-0"
              >
                ×
              </Button>
            </div>
            <p className="text-sm text-gray-600 mb-2">{selectedReport.description}</p>
            <div className="flex gap-2 mb-2">
              <Badge
                variant="outline"
                style={{ color: categoryColors[selectedReport.category] }}
              >
                {selectedReport.category}
              </Badge>
              <Badge variant={selectedReport.priority === 'critical' ? 'destructive' : 'secondary'}>
                {selectedReport.priority}
              </Badge>
            </div>
            <p className="text-xs text-gray-500">{selectedReport.location.address}</p>
            <p className="text-xs text-gray-500">Status: {selectedReport.status}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}