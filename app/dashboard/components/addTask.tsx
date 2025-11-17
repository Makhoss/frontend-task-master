import { useState } from "react";
import { Button } from "~/authentication/components/button";
import { Form } from "~/authentication/components/form";
import { FormTitle } from "~/authentication/components/formTitle";
import { Input } from "~/authentication/components/input";
import type { UserLogged } from "~/types";
import { baseUrl } from "~/utils/constante";
import { getTokenFromStorage } from "~/utils/getUserLogged";

export const AddTask = ({ user }: { user?: UserLogged | null }) => {
  const [description, setDescription] = useState("");
  const [title, setTitle] = useState("");
  const [deadline, setDeadline] = useState(""); // date limite

  const addTask = (event: React.FormEvent) => {
    event.preventDefault();

    fetch(`${baseUrl}/tasks`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getTokenFromStorage()}`,
      },
      body: JSON.stringify({
        title,
        description,
        deadline,
      }),
    })
      .then((response) => response.json())
      .then(() => {
        setTitle("");
        setDescription("");
        setDeadline("");
      })
      .catch((error) => console.error("Erreur lors de la création :", error));
  };

  return (
    <Form position="start">
      <FormTitle title="Nouvelle tâche" />
      <Input label="Titre" type="text" onChange={setTitle} />
      <Input label="Description" type="text" onChange={setDescription} />
      <Input label="Date limite" type="date" onChange={setDeadline} />
      <Button title="Ajouter" onclick={addTask} />
    </Form>
  );
};
