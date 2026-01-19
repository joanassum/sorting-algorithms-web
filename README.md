# Sorting Algorithms Visualizer

An interactive web application that visualizes and explains various sorting algorithms with real-time animations and educational content.

![Sorting Algorithms Visualizer](https://img.shields.io/badge/Status-Complete-brightgreen)
![License](https://img.shields.io/badge/License-MIT-blue)

## Features

### 🎯 Interactive Visualizations
- Real-time sorting animations with color-coded elements
- 6 different sorting algorithms with unique visual patterns
- Adjustable array size (10-100 elements)
- Speed control (Slow/Medium/Fast)
- Pause/Resume functionality

### 📚 Educational Content
- Detailed explanations of each algorithm
- Step-by-step how-it-works guides
- Time and space complexity analysis
- Code implementation examples with syntax highlighting
- Algorithm comparison table

### 🎨 Professional UI
- Modern gradient design with dark theme
- Responsive layout for all screen sizes
- Intuitive controls and clear visual hierarchy
- Real-time statistics (comparisons, swaps)

## Supported Algorithms

| Algorithm | Best Case | Average Case | Worst Case | Space | Stable | In-Place |
|-----------|-----------|--------------|------------|-------|--------|----------|
| Bubble Sort | O(n) | O(n²) | O(n²) | O(1) | Yes | Yes |
| Selection Sort | O(n²) | O(n²) | O(n²) | O(1) | No | Yes |
| Insertion Sort | O(n) | O(n²) | O(n²) | O(1) | Yes | Yes |
| Merge Sort | O(n log n) | O(n log n) | O(n log n) | O(n) | Yes | No |
| Quick Sort | O(n log n) | O(n log n) | O(n²) | O(log n) | No | Yes |
| Heap Sort | O(n log n) | O(n log n) | O(n log n) | O(1) | No | Yes |

## Getting Started

### Prerequisites
- Web browser (Chrome, Firefox, Safari, Edge)
- For Docker deployment: Docker installed

### Quick Start (Local)
1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd sorting-algorithms-web
   ```

2. Open `index.html` in your web browser:
   ```bash
   open index.html
   ```
   Or simply double-click the file.

### Using Docker

#### Build the Docker image:
```bash
docker build -t sorting-algorithms-visualizer .
```

#### Run the container:
```bash
docker run -d -p 8082:8082 --name sorting-visualizer sorting-algorithms-visualizer
```

#### Access the application:
Open your browser and navigate to:
```
http://localhost:8082
```

#### Stop the container:
```bash
docker stop sorting-visualizer
docker rm sorting-visualizer
```

### Docker Compose (Alternative)
Create a `docker-compose.yml` file:
```yaml
version: '3.8'
services:
  sorting-visualizer:
    build: .
    ports:
      - "8082:8082"
    restart: unless-stopped
```

Then run:
```bash
docker-compose up -d
```

## Usage Guide

### Controls
1. **Algorithm Selection**: Choose from 6 sorting algorithms
2. **Array Size**: Adjust the number of elements (10-100)
3. **Speed Control**: Set animation speed (Slow/Medium/Fast)
4. **Generate New Array**: Create a new random array
5. **Start Sorting**: Begin the visualization
6. **Pause/Resume**: Pause or resume the animation
7. **Reset**: Stop and reset to initial state

### Understanding the Visualization
- **Blue Bars**: Unsorted elements
- **Red Bars**: Currently comparing elements
- **Green Bars**: Sorted elements
- **Yellow Bars**: Pivot element (Quick Sort only)

### Educational Features
- Each algorithm includes a detailed explanation
- Step-by-step breakdown of how the algorithm works
- Real-time statistics show algorithm performance
- Code examples demonstrate actual implementation

## Project Structure

```
sorting-algorithms-web/
├── index.html          # Main HTML file
├── styles.css          # CSS styles
├── script.js           # JavaScript with all algorithms
├── Dockerfile          # Docker configuration
├── README.md           # This file
└── (optional) docker-compose.yml
```

## Technical Details

### Technologies Used
- **HTML5**: Structure and semantic markup
- **CSS3**: Styling with modern features (flexbox, grid, gradients)
- **JavaScript (ES6+)**: Algorithm implementations and interactivity
- **Canvas API**: Real-time visualization rendering
- **Prism.js**: Syntax highlighting for code examples
- **Font Awesome**: Icon library
- **Google Fonts**: Typography

### Key JavaScript Functions
- `bubbleSortDemo()`: Visualizes Bubble Sort algorithm
- `selectionSortDemo()`: Visualizes Selection Sort algorithm
- `insertionSortDemo()`: Visualizes Insertion Sort algorithm
- `mergeSortDemo()`: Visualizes Merge Sort algorithm
- `quickSortDemo()`: Visualizes Quick Sort algorithm
- `heapSortDemo()`: Visualizes Heap Sort algorithm
- `drawArray()`: Renders the visualization canvas
- `sleep()`: Controls animation timing

## Development

### Local Development
1. Fork and clone the repository
2. Make changes to HTML, CSS, or JavaScript files
3. Test locally by opening `index.html` in a browser
4. Commit and push changes

### Adding New Algorithms
1. Add the algorithm to the `getAlgorithmInfo()` function
2. Implement the visualization function (e.g., `newAlgorithmDemo()`)
3. Add to the switch statement in `startSorting()`
4. Update the algorithm comparison table in `index.html`

## Performance Considerations
- The visualization is optimized for arrays up to 100 elements
- Larger arrays may cause performance issues due to animation frequency
- The step delay is adjusted based on speed setting (50-150ms)
- All algorithms are implemented with async/await for smooth animations

## Educational Value

This project serves as an excellent educational tool for:
- Computer science students learning about sorting algorithms
- Developers understanding algorithm complexity
- Educators demonstrating algorithmic concepts
- Interview preparation for technical roles

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Inspired by various sorting algorithm visualizers
- Thanks to the open-source community for tools and libraries
- Special thanks to educators who make computer science accessible

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## Support

For issues, questions, or suggestions:
1. Check the [Issues](https://github.com/yourusername/sorting-algorithms-web/issues) page
2. Create a new issue if needed

---

**Happy Sorting!** 🚀
