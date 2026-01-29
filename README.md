This project is a React-based engineering dashboard built for a hackathon challenge.
The objective is to create a web application that visualizes and analyzes structured data extracted from engineering drawings using an ML-powered API.

The API processes:
PNID (Piping and Instrumentation Diagrams)
Isometric drawings

and returns Material Take-Off (MTO) data such as equipment, instruments, pipes, materials, sizes, and quantities.

This dashboard presents that data in a clear, interactive, and engineer-friendly format.
The hackathon provides a secured ML API that:

Requires bearer token authentication
Has CORS restrictions
Is intended for controlled or backend usage

Due to browser access restrictions, this project currently uses realistic mock data that:

Matches the exact API response format
Includes inconsistent values, similar to real ML output
Allows full demonstration of data handling and visualization logic

The application is built around the API contract, so switching from mock data to live API responses does not require architectural changes.

Features Implemented

PNID Analysis:
Equipment distribution by type
Instrument distribution
Pipe size and material analysis
Equipment details table

Isometric Analysis:
Element type distribution (pipes, fittings, valves)
Material usage breakdown
Pipe segment length analysis
Detailed MTO table

Common Features:
Interactive filtering
Summary insights (most common materials, largest sizes)
Export to CSV and JSON
Clean technical UI suitable for engineering use

Data Normalization
ML-generated data often contains inconsistencies such as:
Different casing (CS, cs, carbon steel)
Different size formats (4in, 4 in, 4inch)
Varying type naming

This project includes a normalization layer that:
Standardizes materials
Normalizes component types
Extracts numeric values from sizes

This ensures accurate charts, summaries, and comparisons.

What This Project Demonstrates:
Ability to work from an API specification
Handling of real-world, inconsistent data
Strong React fundamentals
Data visualization and filtering
Clean code structure and documentation





