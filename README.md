# ChatGPT Clone with Voice Input

This project provides a simple web application that functions as a ChatGPT clone with both text and voice input capabilities.

## Features

- Chat UI with scrollable message display.
- Text input and "Send" button.
- Microphone button for push-to-talk speech input (Web Speech API).
- Toggle button for continuous listening mode.
- Text-to-speech (TTS) for bot responses (SpeechSynthesis API).
- Backend powered by Node.js and Express, integrating with Mistral Chat API.

## Getting Started

Follow these instructions to get the project up and running on your local machine.

### Prerequisites

- Node.js (v14 or higher) and npm installed.
- A Mistral AI API key.

### Installation

1.  **Clone the repository (if applicable) or create the files provided.**

2.  **Navigate to the project directory:**
    ```bash
    cd D:\AI assistant
    ```

3.  **Install the backend dependencies:**
    ```bash
    npm install
    ```

4.  **Create a `.env` file in the root directory**

    Create a file named `.env` in the root of your project (e.g., `D:\AI assistant\.env`).

    Add your Mistral AI API key to this file:
    ```
    MISTRAL_API_KEY=your_mistral_api_key_here
    ```
    Replace `your_mistral_api_key_here` with your actual Mistral AI API key.

### Running the Application

1.  **Start the backend server:**
    ```bash
    node server.js
    ```

2.  **Access the frontend:**

    Open your web browser and navigate to `http://localhost:3000` (or the port specified in your `server.js` if you modified it).

## Usage

- **Text Input:** Type your message in the input field and click "Send" or press Enter.
- **Voice Input (Push-to-Talk):** Click and hold the microphone button (🎤) to speak. Release the button to send your message.
- **Continuous Listening:** Toggle the "Continuous Listening" switch. When enabled, the application will continuously listen for your speech. Once speech is detected, it will be processed and sent to the bot. The microphone will remain active to listen for subsequent input.
- **Bot Responses:** The bot's responses will appear in the chat box and will also be spoken aloud using your browser's text-to-speech functionality.

## Future Enhancements (Optional)

- **Wake Word Detection:** For actual hotword detection (e.g., "Hey Assistant"), consider integrating with libraries like [Porcupine (Picovoice)](https://picovoice.ai/platform/porcupine/) or [Vosk](https://alphacephei.com/vosk/). These typically require more advanced client-side processing or dedicated server-side components.
- **Error Handling:** Enhance error handling for network issues and API failures.
- **User Interface:** Improve the styling and add more advanced UI elements.
- **Chat History:** Implement saving and loading chat history.
