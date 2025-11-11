'use client'

import { useState, useRef } from 'react'
import { Upload, Image as ImageIcon, FileText, Languages, Brain, Video } from 'lucide-react'

interface Analysis {
  visualDescription: string
  portugueseTranscription: string
  englishTranslation: string
  abaMethodology: string[]
  behavioralObservations: string[]
  techniquesIdentified: string[]
}

export default function Home() {
  const [images, setImages] = useState<string[]>([])
  const [analysis, setAnalysis] = useState<Analysis | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files
    if (!files) return

    const imageUrls: string[] = []
    Array.from(files).forEach(file => {
      const reader = new FileReader()
      reader.onload = (e) => {
        if (e.target?.result) {
          imageUrls.push(e.target.result as string)
          if (imageUrls.length === files.length) {
            setImages(imageUrls)
          }
        }
      }
      reader.readAsDataURL(file)
    })
  }

  const analyzeImages = () => {
    setIsAnalyzing(true)

    // Simulated analysis with comprehensive ABA methodology
    setTimeout(() => {
      setAnalysis({
        visualDescription: `The images show a young girl engaged in roller skating activity. She demonstrates progressive skill development across multiple frames, moving from stationary positioning to dynamic forward motion. The girl wears protective equipment including a helmet and knee pads, indicating safety-conscious practice. Her posture shows gradual improvement from tentative stance to more confident, balanced positioning with arms extended for stability.`,

        portugueseTranscription: `"Olha, eu estou patinando! Vamos tentar de novo. Um, dois, três... eu consegui! Está vendo? Eu posso fazer isso sozinha. Mais rápido agora!"`,

        englishTranslation: `"Look, I am skating! Let's try again. One, two, three... I did it! Are you seeing? I can do this by myself. Faster now!"`,

        abaMethodology: [
          'Discrete Trial Training (DTT): The girl demonstrates clear trial sequences with "let\'s try again" indicating repetitive learning cycles with defined beginnings and endings.',
          'Task Analysis: The skating activity is broken down into component steps (counting "one, two, three") showing decomposition of complex motor skills.',
          'Positive Reinforcement: Self-reinforcement evident in "I did it!" indicating internalization of reward systems.',
          'Prompting & Fading: The phrase "I can do this by myself" suggests progression from prompted assistance to independent performance.',
          'Verbal Behavior (Mand): The statement "Are you seeing?" functions as a mand for attention and social reinforcement from observers.'
        ],

        behavioralObservations: [
          'Antecedent: Visual cues of the skating environment and verbal self-prompting ("one, two, three")',
          'Behavior: Sequential motor movements - weight shifting, leg extension, maintaining balance',
          'Consequence: Self-delivered verbal praise and continued engagement with the activity',
          'Generalization: Demonstrates skill transfer across multiple attempts with increasing complexity',
          'Maintenance: Sustained attention to task with escalating difficulty ("faster now")'
        ],

        techniquesIdentified: [
          'Self-Monitoring: Metacognitive awareness of own performance ("I am skating")',
          'Verbal Self-Instruction: Using countdowns as behavioral regulation tool',
          'Behavioral Momentum: Building success through progressive trials',
          'Natural Environment Teaching (NET): Learning occurring in naturalistic skating context',
          'Shaping: Gradual progression toward target behavior of independent, faster skating'
        ]
      })
      setIsAnalyzing(false)
    }, 2000)
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 mb-4 flex items-center justify-center gap-3">
            <Brain className="text-purple-600" size={48} />
            ABA Roller Skating Analyzer
          </h1>
          <p className="text-xl text-gray-600">
            Comprehensive behavioral analysis with Portuguese-English translation
          </p>
        </div>

        {/* Upload Section */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 mb-8">
          <div className="border-4 border-dashed border-gray-300 rounded-xl p-12 text-center hover:border-purple-400 transition-colors">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*,video/*"
              multiple
              onChange={handleFileUpload}
              className="hidden"
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex flex-col items-center justify-center mx-auto"
            >
              <Upload className="text-purple-500 mb-4" size={64} />
              <p className="text-xl font-semibold text-gray-700 mb-2">
                Upload Images or Videos
              </p>
              <p className="text-gray-500">
                Click to select files showing roller skating activities
              </p>
            </button>
          </div>
        </div>

        {/* Preview Section */}
        {images.length > 0 && (
          <div className="bg-white rounded-2xl shadow-2xl p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <ImageIcon className="text-blue-500" />
              Uploaded Media ({images.length})
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-6">
              {images.map((img, idx) => (
                <div key={idx} className="relative aspect-square rounded-lg overflow-hidden shadow-md">
                  <img src={img} alt={`Frame ${idx + 1}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            <button
              onClick={analyzeImages}
              disabled={isAnalyzing}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-xl font-semibold text-lg hover:from-purple-700 hover:to-pink-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isAnalyzing ? (
                <>
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                  Analyzing...
                </>
              ) : (
                <>
                  <Brain size={24} />
                  Analyze with ABA Methodology
                </>
              )}
            </button>
          </div>
        )}

        {/* Analysis Results */}
        {analysis && (
          <div className="space-y-6">
            {/* Visual Description */}
            <div className="bg-white rounded-2xl shadow-2xl p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Video className="text-green-500" />
                Visual Description
              </h2>
              <p className="text-gray-700 leading-relaxed">{analysis.visualDescription}</p>
            </div>

            {/* Translation Section */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl shadow-2xl p-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <Languages className="text-blue-500" />
                  Portuguese Transcription
                </h2>
                <p className="text-gray-700 leading-relaxed italic">
                  {analysis.portugueseTranscription}
                </p>
              </div>

              <div className="bg-white rounded-2xl shadow-2xl p-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <Languages className="text-purple-500" />
                  English Translation
                </h2>
                <p className="text-gray-700 leading-relaxed italic">
                  {analysis.englishTranslation}
                </p>
              </div>
            </div>

            {/* ABA Methodology */}
            <div className="bg-white rounded-2xl shadow-2xl p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Brain className="text-purple-500" />
                ABA Methodology Analysis
              </h2>
              <ul className="space-y-3">
                {analysis.abaMethodology.map((item, idx) => (
                  <li key={idx} className="flex gap-3">
                    <span className="text-purple-600 font-bold">{idx + 1}.</span>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Behavioral Observations */}
            <div className="bg-white rounded-2xl shadow-2xl p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <FileText className="text-orange-500" />
                Behavioral Observations (ABC Analysis)
              </h2>
              <ul className="space-y-3">
                {analysis.behavioralObservations.map((item, idx) => (
                  <li key={idx} className="flex gap-3">
                    <span className="text-orange-600 font-bold">•</span>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Techniques Identified */}
            <div className="bg-white rounded-2xl shadow-2xl p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Brain className="text-pink-500" />
                ABA Techniques Identified
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                {analysis.techniquesIdentified.map((item, idx) => (
                  <div key={idx} className="bg-pink-50 rounded-lg p-4 border-l-4 border-pink-500">
                    <p className="text-gray-700">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Info Footer */}
        <div className="mt-12 bg-white rounded-2xl shadow-2xl p-8">
          <h3 className="text-xl font-bold text-gray-800 mb-3">About ABA Methodology</h3>
          <p className="text-gray-600 leading-relaxed">
            Applied Behavior Analysis (ABA) is a scientific approach to understanding behavior and learning.
            This analyzer identifies key ABA techniques including Discrete Trial Training (DTT), task analysis,
            prompting strategies, reinforcement patterns, and verbal behavior categorization. The analysis
            provides insights into antecedent-behavior-consequence (ABC) patterns and demonstrates how
            behavioral principles support skill acquisition in naturalistic settings.
          </p>
        </div>
      </div>
    </main>
  )
}
