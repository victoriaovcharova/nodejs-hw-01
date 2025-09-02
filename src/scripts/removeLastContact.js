import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';

export const removeLastContact = async () => {
  try {
    const contacts = await readContacts();
    const contactsWithoutLast = contacts.filter(
      (contact) => contact.id !== contacts[contacts.length - 1].id,
    );
    await writeContacts(contactsWithoutLast);
  } catch (error) {
    console.error('Error removing last contact:', error);
  }
};

removeLastContact();
