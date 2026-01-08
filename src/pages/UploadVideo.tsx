import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "../store/store";
import Header from "../components/Header";

export const UploadVideo = () => {
  const { user } = useSelector((state: RootState) => state.auth);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="max-w-2xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-6">Upload Video</h1>
        
        <div className="bg-secondary/30 border-2 border-dashed border-border rounded-xl p-12 text-center mb-6">
          <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
          </div>
          <p className="text-lg font-medium mb-2">Drag and drop video files to upload</p>
          <p className="text-sm text-muted-foreground mb-4">Your videos will be private until you publish them.</p>
          <button className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
            Select Files
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1.5">Title</label>
            <input
              type="text"
              placeholder="Add a title that describes your video"
              className="w-full px-4 py-2 border border-border rounded-md outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">Description</label>
            <textarea
              rows={4}
              placeholder="Tell viewers about your video"
              className="w-full px-4 py-2 border border-border rounded-md outline-none focus:ring-1 focus:ring-blue-500 resize-none"
            />
          </div>
        </div>

        <p className="text-sm text-muted-foreground mt-6">
          Signed in as: <span className="font-medium">{user?.name}</span>
        </p>

        <div className="flex gap-3 mt-6">
          <Link to="/" className="px-4 py-2 hover:bg-secondary rounded-md transition-colors">
            Cancel
          </Link>
          <button className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
            Upload
          </button>
        </div>
      </div>
    </div>
  );
};
