import { createFakeContact } from '../utils/createFakeContact.js';
import { writeContacts } from '../utils/writeContacts.js';
import { readContacts } from '../utils/readContacts.js';

const generateContacts = async (number) => {
  try {
    const existingContacts = await readContacts();
    for (let i = 0; i < number; i++) {
      const contact = createFakeContact();
      existingContacts.push(contact);
    }
    await writeContacts(existingContacts);
  } catch (error) {
    console.error('Error generating contacts:', error);
  }
};

generateContacts(5);
