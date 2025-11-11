# cloudinary_utils.py

import os
from dotenv import load_dotenv
import cloudinary
import cloudinary.uploader

# Load environment variables
load_dotenv()

# Configure Cloudinary
cloudinary.config(
    cloud_name=os.getenv("CLOUD_NAME"),
    api_key=os.getenv("API_KEY"),
    api_secret=os.getenv("API_SECRET"),
    secure=True  # Always use HTTPS
)

def upload_image(file_path, folder=None, public_id=None):
    """
    Upload an image to Cloudinary.

    :param file_path: Path to the image file
    :param folder: Cloudinary folder (optional)
    :param public_id: Custom name for the image (optional)
    :return: Cloudinary response dictionary
    """
    try:
        response = cloudinary.uploader.upload(
            file_path,
            folder=folder,
            public_id=public_id,
            resource_type="image",
            overwrite=True
        )
        return response
    except Exception as e:
        raise RuntimeError(f"Cloudinary image upload failed: {str(e)}")
