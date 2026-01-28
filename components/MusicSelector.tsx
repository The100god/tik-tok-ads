import { AdFormData } from "@/types/ad";

interface Props {
  form: AdFormData;
  setForm: (f: AdFormData) => void;
}

export default function MusicSelector({ form, setForm }: Props) {
  return (
    <div className="space-y-2">
      <select
        title="musicOption"
        className="border-2 text-black rounded-lg p-2 w-full"
        onChange={(e) =>
          setForm({
            ...form,
            musicOption: e.target.value as any,
          })
        }
      >
        <option value="existing">Existing Music ID</option>
        <option value="upload">Upload / Custom Music</option>
        <option value="none">No Music</option>
      </select>

      {form.musicOption !== "none" && (
        <input
          className="border-2 rounded-lg text-black p-2 w-full"
          placeholder="Music ID"
          onChange={(e) =>
            setForm({ ...form, musicId: e.target.value })
          }
        />
      )}

      {form.musicOption === "none" &&
        form.objective === "Conversions" && (
          <p className="text-red-600 text-sm">
            Music is mandatory for Conversion ads.
          </p>
        )}
    </div>
  );
}
