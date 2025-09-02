import { writeContacts } from '../utils/writeContacts.js';
import { createFakeContact } from '../utils/createFakeContact.js';
import { readContacts } from '../utils/readContacts.js';

export const addOneContact = async () => {
  try {
    const newContact = createFakeContact();
    const existingContacts = await readContacts();
    await writeContacts([...existingContacts, newContact]);
  } catch (error) {
    console.error('Error adding one contact:', error);
  }
};

addOneContact();
