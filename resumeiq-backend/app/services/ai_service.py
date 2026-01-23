import json
import os
from groq import Groq
from app.core.config import settings

class AIService:
    def __init__(self):
        self.client = Groq(
            api_key=settings.GROQ_API_KEY
        )

    def analyze_resume(self, resume_text: str, job_description: str = None) -> dict:
        """
        Analyzes the resume text against a job description (optional) using Groq.
        Returns a structured JSON with score, skills, and suggestions.
        """
        if not settings.GROQ_API_KEY:
            raise Exception("Groq API key not configured")

        prompt = f"""
        You are an expert ATS (Applicant Tracking System) and Resume Coach. 
        Analyze the following resume text. 
        
        RESUME TEXT:
        {resume_text[:4000]}  # Truncate to avoid context limits if necessary
        
        {f'JOB DESCRIPTION: {job_description[:4000]}' if job_description else ''}

        Provide a structured JSON response with the following fields:
        1. "score": A number between 0-100 representing the resume quality/match.
        2. "skills": A list of technical and soft skills found in the resume.
        3. "missing_skills": A list of important skills missing (only if Job Description is provided).
        4. "summary": A brief professional summary of the candidate.
        5. "suggestions": A list of actionable improvements for the resume.
        
        Output ONLY valid JSON. Do not add any markdown formatting or explanation.
        """

        try:
            chat_completion = self.client.chat.completions.create(
                messages=[
                    {
                        "role": "system",
                        "content": "You are a helpful assistant that outputs only JSON."
                    },
                    {
                        "role": "user",
                        "content": prompt,
                    }
                ],
                model="mixtral-8x7b-32768", # Using Mixtral for good performance/context
                temperature=0.1,
                response_format={"type": "json_object"}
            )
            
            response_content = chat_completion.choices[0].message.content
            return json.loads(response_content)

        except Exception as e:
            print(f"AI Analysis Error: {e}")
            # Return a fallback/error structure
            return {
                "score": 0,
                "skills": [],
                "missing_skills": [],
                "summary": "Error analyzing resume.",
                "suggestions": ["Please try again later."]
            }
