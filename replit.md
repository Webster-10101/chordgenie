# Overview

This is a songwriting chord progression generator application that helps musicians create chord progressions for their songs. The app uses AI-powered suggestions based on mood, genre, and music theory principles to generate musically intelligent chord progressions. It features interactive guitar fretboard and piano keyboard visualizations to help users learn how to play the generated chords.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Runtime Environment
- **Node.js Application**: Basic JavaScript/Node.js runtime environment
- **Package Management**: Uses npm for dependency management with standard package.json configuration

## AI Integration Layer
- **OpenAI SDK**: Primary dependency for interacting with OpenAI's API services
- **API Communication**: Designed to handle requests to OpenAI's endpoints for various AI capabilities including text generation, embeddings, and other AI models

## Development Structure
- **Minimal Setup**: Currently contains only essential configuration files
- **Extensible Foundation**: Structure allows for easy expansion into different application types (CLI tools, web services, or standalone scripts)

## Design Decisions
- **Lightweight Architecture**: Chose a minimal dependency approach, including only the OpenAI SDK to keep the project lean
- **Flexible Foundation**: No predetermined application structure, allowing for various implementation patterns based on specific use cases

# External Dependencies

## AI Services
- **OpenAI API**: Core integration for accessing GPT models, embeddings, and other AI capabilities through the official OpenAI SDK (v5.19.1)

## Optional Dependencies
- **WebSocket Support**: Optional ws library support for real-time AI interactions
- **Schema Validation**: Optional Zod library support for data validation and type safety

## Development Tools
- **NPM Registry**: Standard Node.js package management for dependency resolution and updates