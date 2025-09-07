import { Contact } from "../models/contact.model.js";

//GET - /api/contacts/ - for getting contacts
export const listContacts = async (req, res) => {
  try {
    const { q, type } = req.query;
    const filter = { businessId: req.user.businessId };
    if (q) filter.name = { $regex: q, $options: "i" };
    if (type) filter.type = type;
    const contacts = await Contact.find(filter).sort({ name: 1 });
    res.json(contacts);
  } catch (err) {
    console.error(err); res.status(500).json({ error: "Server error" });
  }
};

//POST - /api/contacts/ - for creating a contact
export const createContact = async (req, res) => {
  try {
    const { name, phone, email, address, type } = req.body;
    if (!name || !type) return res.status(400).json({ error: "name and type required" });
    const contact = await Contact.create({ name, phone, email, address, type, businessId: req.user.businessId });
    res.status(201).json(contact);
  } catch (err) {
    console.error(err); res.status(500).json({ error: "Server error" });
  }
};

//PUT - /api/contacts/:id - for updating a contact
export const updateContact = async (req, res) => {
  try {
    const { id } = req.params;
    const contact = await Contact.findOneAndUpdate({ _id: id, businessId: req.user.businessId }, req.body, { new: true });
    if (!contact) return res.status(404).json({ error: "Contact not found" });
    res.json(contact);
  } catch (err) {
    console.error(err); res.status(500).json({ error: "Server error" });
  }
};

//DELETE - /api/contacts/:id - for deleting a contact
export const deleteContact = async (req, res) => {
  try {
    const { id } = req.params;
    const contact = await Contact.findOneAndDelete({ _id: id, businessId: req.user.businessId });
    if (!contact) return res.status(404).json({ error: "Contact not found" });
    res.json({ message: "Contact Deleted Successfully" });
  } catch (err) {
    console.error(err); res.status(500).json({ error: "Server error" });
  }
};
