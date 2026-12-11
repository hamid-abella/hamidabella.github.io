// Keep project IDs stable so shared case-study links continue to work.
const portfolio = {
  name: 'Hamid A. Bella',
  summary: 'I’m Abdelhamid, a data science and AI engineering student in Morocco. I build data pipelines and machine learning systems for forecasting, mapping and computer vision.',
  bio: 'I study Data Science, Big Data and AI at ENSIASD, Ibn Zohr University. My work spans the data behind a forecast, the evaluation of a radar change map and the recognition of Arabic letters on Moroccan license plates.',
  resume: './cv_english_germany.pdf',
  contacts: [
    { label: 'LinkedIn ↗', url: 'https://www.linkedin.com/in/hamid-abella/' },
    { label: 'GitHub ↗', url: 'https://github.com/hamid-abella' }
  ],
  categories: ['Personal', 'Hackathon', 'Internship'],
  certifications: [], // { id, title, issuer, url, skills: ['Python'] }
  volunteering: [], // { title, organization, description }
  projects: [
    {
      id: 'urbanflow-ai', title: 'UrbanFlow AI', category: 'Personal', status: 'Completed',
      featured: true, art: 'pipeline', skills: ['Airflow', 'PySpark', 'dbt', 'MLflow', 'FastAPI'],
      description: 'Forecasting the next 24 hours of taxi pickups across New York City.',
      sections: [
        ['The question', 'How much demand should a taxi zone expect in each of the next 24 hours? Answering that starts with a consistent hourly history and weather information that would actually have been available when making each forecast.'],
        ['Building the data pipeline', 'I orchestrated a PySpark batch pipeline with Airflow to combine NYC Yellow Taxi trips, weather and holiday calendars. Raw files went into MinIO. Incremental dbt models in PostgreSQL produced hourly pickup counts by zone with automated quality checks.'],
        ['Testing the forecast', 'I compared XGBoost and Random Forest with a seasonal naïve baseline using rolling-origin backtests. Archived weather forecasts preserved the information available at prediction time. I examined errors by zone and forecast horizon.'],
        ['Delivering predictions', 'I tracked experiments and model versions with MLflow, then served batch predictions through a Dockerized FastAPI service on Azure Container Apps. A Streamlit and Plotly dashboard exposed the forecasts, GitHub Actions ran tests, and Evidently monitored drift.']
      ]
    },
    {
      id: 'sardance', title: 'SARdance', category: 'Hackathon', status: 'Completed',
      featured: true, art: 'forecast', skills: ['Python', 'FastAPI', 'Gradient boosting', 'Spatial validation'],
      description: 'Mapping fires and floods from satellite radar time series at 40 m resolution.',
      sections: [
        ['My role', 'I led data processing and machine learning for Team NovaCode at the 2026 NASA Space Apps Challenge. We used NISAR L-band radar time series for environmental change monitoring.'],
        ['From acquisitions to maps', 'I led development of an Azure-hosted Python pipeline with automated acquisition checks and a FastAPI interface. I engineered 28 temporal features per pixel and trained a gradient-boosted classifier using weak labels derived from Sentinel-1 and Sentinel-2 observations.'],
        ['Measuring false alarms', 'Class-specific confidence thresholds brought false alarms on a no-event test zone from 32% to 1.8%. Spatial block hold-outs and unseen radar tracks tested how well the classifier transferred to new areas.'],
        ['Where it struggled', 'Burned-area detection reached an F1 of 0.85 and flood detection reached 0.84. On an additional track, flood F1 dropped to 0.56. That difference prompted further error analysis across tracks.']
      ]
    },
    {
      id: 'park-i', title: 'PARK-I plate recognition', category: 'Internship', status: 'Completed',
      featured: false, art: 'pipeline', skills: ['OpenCV', 'PyTorch', 'OCR', 'ONNX'],
      description: 'Reading digits and Arabic letters on Moroccan license plates at GEOSO.',
      sections: [
        ['Computer vision internship', 'At GEOSO in Casablanca, I combined YOLO26n plate detection, OpenCV perspective correction and full-plate OCR for PARK-I. The detector reached 99.5% mAP@0.5 on 239 validation images.'],
        ['Recognition and validation', 'I trained a MobileNetV4–Transformer and expanded the labeled OCR dataset from 2,932 to 8,126 images through human-verified pre-annotation. Grouping by plate identity before splitting kept the same plate out of both sets. Exact-match accuracy reached 88.79% on 1,240 validation crops.'],
        ['Integration', 'I compared export formats and delivered PyTorch models for web integration and ONNX models for mobile integration.']
      ]
    }
  ]
};
