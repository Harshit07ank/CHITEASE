import os
import shutil
import zipfile

project_dir = r"h:\IRIS\my-command-center"
env_file = os.path.join(project_dir, ".env")
env_local_file = os.path.join(project_dir, ".env.local")
env_example_file = os.path.join(project_dir, ".env.example")
gitignore_file = os.path.join(project_dir, ".gitignore")
zip_output = os.path.join(project_dir, "iris-secure-submission.zip")

# 1. Rename .env to .env.local to keep their env working locally, securely ignored
if os.path.exists(env_file):
    shutil.move(env_file, env_local_file)
    print("Moved .env to .env.local")

# 2. Create .env.example
with open(env_example_file, "w") as f:
    f.write("""VITE_GEMINI_API_KEY=your_gemini_api_key_here

VITE_FIREBASE_API_KEY=your_firebase_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
""")
print("Created .env.example")

# 3. Fix .gitignore to ensure .env is ignored
try:
    with open(gitignore_file, "r") as f:
        content = f.read()
    if ".env" not in content:
        with open(gitignore_file, "a") as f:
            f.write("\n.env\n.env.*\n")
        print("Updated .gitignore")
except Exception as e:
    print("Error reading gitignore:", e)

# 4. Create secure ZIP
excludes = [".git", ".firebase", "node_modules", "dist", ".env.local", "iris-secure-submission.zip"]
def should_exclude(path):
    for ex in excludes:
        # Check if ex is exactly a part of the path
        if "\\" + ex + "\\" in path or path.endswith("\\" + ex):
            return True
    return False

with zipfile.ZipFile(zip_output, "w", zipfile.ZIP_DEFLATED) as zipf:
    for root, dirs, files in os.walk(project_dir):
        # Modify dirs in-place to skip excluded directories
        dirs[:] = [d for d in dirs if d not in excludes]
        
        for file in files:
            if file in excludes:
                continue
            file_path = os.path.join(root, file)
            # Add file to zip
            arcname = os.path.relpath(file_path, project_dir)
            zipf.write(file_path, arcname)

print("Created zip successfully at:", zip_output)
