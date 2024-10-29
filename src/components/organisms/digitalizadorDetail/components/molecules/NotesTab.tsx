import { update_collection_notes } from "@/api/packages/collections";
import { ButtonAtom, GridAtom, InputTextAtom } from "@/components/atoms";
import { useEffect, useState } from "react";

export const NotesTab = ({
  uuid,
  notes,
  onCallBack,
}: {
  uuid: string;
  notes: string;
  onCallBack: (value: string) => void;
}) => {
  const [noteData, setNoteData] = useState<string>(notes);
  const [noteIsDifferent, setNoteIsDifferent] = useState<boolean>(false);

  const handleUpdateNotes = () => {
    setNoteIsDifferent(false);
    update_collection_notes({
      data: { collection_uuid: uuid, notes: noteData },
    }).then(() => onCallBack(noteData));
  };

  const handleDifferent = (value: string) => {
    if (value !== notes) {
      setNoteIsDifferent(true);
    } else {
      setNoteIsDifferent(false);
    }
  };

  useEffect(() => {
    handleDifferent(noteData);
  }, [noteData]);

  return (
    <GridAtom pt={2} style={{ minHeight: "100%" }}>
      <InputTextAtom
        field={{
          placeholder: "Escreva aqui as suas notas sobre esta coleção...",
        }}
        style={{ minHeight: 312 }}
        variant="ghost"
        multiline
        defaultValue={noteData}
        onChangeCallback={(value) => {
          setNoteData(value as string);
        }}
      />
      <ButtonAtom
        variant="outlined"
        disabled={!noteIsDifferent}
        onClick={handleUpdateNotes}
      >
        Guardar
      </ButtonAtom>
    </GridAtom>
  );
};
