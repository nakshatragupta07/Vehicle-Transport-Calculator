# Vehicle Transport Calculator (VTC)

A modern web application for calculating travel time, fuel consumption, and range validation for various Indian vehicles.

## Features

- ✅ **Distance to Time Conversion** - Calculate travel time based on vehicle type and distance
- ✅ **Fuel Consumption Calculator** - Determine fuel needed for your journey
- ✅ **Range Validation** - Check if vehicle can complete the journey without refueling
- ✅ **Compare All Options** - View comparison table with all 10 vehicles simultaneously
- ✅ **Responsive Design** - Works seamlessly on mobile, tablet, and desktop
- ✅ **Modern UI** - Beautiful gradient design with smooth animations

## Supported Vehicles

| Vehicle | Top Speed | Efficiency | Max Range |
|---------|-----------|------------|-----------|
| Maruti Suzuki Alto | 140 km/h | 22.05 km/L | 771.75 km |
| Hyundai i20 | 180 km/h | 20.35 km/L | 753.05 km |
| Tata Nexon | 180 km/h | 17.57 km/L | 772.68 km |
| Honda City | 180 km/h | 17.8 km/L | 712.0 km |
| Mahindra Thar | 155 km/h | 15.2 km/L | 866.4 km |
| Toyota Innova Crysta | 179 km/h | 11.25 km/L | 618.75 km |
| Kia Seltos | 170 km/h | 16.8 km/L | 840.0 km |
| Renault Kwid | 150 km/h | 22.3 km/L | 624.4 km |
| Ford EcoSport | 182 km/h | 15.9 km/L | 826.8 km |
| Tata Tiago | 150 km/h | 23.84 km/L | 834.4 km |

## Installation

### Prerequisites
- Node.js (version 12 or higher)
- npm (comes with Node.js)

### Setup

1. Clone the repository:
```bash
git clone <your-repo-url>
cd Cleanomatics-Coding-Assessment-main
```

2. Install dependencies:
```bash
npm install
```

3. Start the server:
```bash
npm start
```

4. Open your browser and navigate to:
```
http://localhost:8000
```

## Usage

1. **Enter Distance**: Input the distance you want to travel (in kilometers)
2. **Select Vehicle**: Choose a vehicle from the dropdown menu
3. **Click Calculate**: Press the calculate button to see results
4. **View Results**: 
   - Primary result card shows time, fuel, and range for selected vehicle
   - Comparison table displays all vehicles with the same distance

## Project Structure

```
Cleanomatics-Coding-Assessment-main/
│
├── server.js                   # Node.js + Express server
├── package.json                # Project dependencies
│
└── public/                     # Static files
    ├── index.html              # Main application page
    ├── css/
    │   └── styles.css          # Styling and responsive design
    ├── js/
    │   └── transport.js        # Application logic
    └── images/                 # Image assets
```

## Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Backend**: Node.js, Express.js
- **Design**: Flexbox, CSS Grid, Gradient backgrounds
- **Features**: Responsive design, Accessibility (ARIA), Print styles

## Calculations

### Travel Time
```
Time (hours) = Distance (km) / Top Speed (km/h)
```

### Fuel Consumption
```
Fuel (liters) = Distance (km) / Efficiency (km/L)
```

### Range Validation
```
In Range = Distance ≤ Max Range
```

## Responsive Breakpoints

- **Mobile**: < 600px
- **Tablet**: 600px - 899px
- **Desktop**: 900px+
- **Large Screen**: 1200px+
- **Extra Large**: 1600px+

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is for educational purposes.

## Author

Custom Implementation for Cleanomatics Coding Assessment
