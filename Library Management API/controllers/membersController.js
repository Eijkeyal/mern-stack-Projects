import path from "path";
import { readData, writeData } from "../utils/fileHandler.js";

const filePath = path.resolve("data/members.json");

//get all members
export const getAllMembers = async (req, res) => {
  const members = await readData(filePath);
  res.status(200).json(members);
};

//get single members by ID
export const getMemberById = async (req, res) => {
  const members = await readData(filePath);
  const memberId = parseInt(req.params.id);
  const member = members.find((m) => m.id === memberId);
  if (!member) {
    return res
      .status(404)
      .json({ message: `Member with ID ${memberId} not found` });
  }
  res.status(200).json(member);
};

//create new member
export const createMember = async (req, res) => {
  const { name, email, membershipType } = req.body;
  if (!name || !email) {
    return res
      .status(400)
      .json({ message: "Name and Email are required fields" });
  }
  const members = await readData(filePath);
  const newMember = {
    id: members.length > 0 ? members[members.length - 1].id + 1 : 1,
    name,
    email,
    membershipType: membershipType || "Standard",
  };
  members.push(newMember);
  await writeData(filePath, members);
  res
    .status(201)
    .json({ message: "Member Registered Successfully", newMember: newMember });
};

//update member
export const updateMember = async (req, res) => {
  const members = await readData(filePath);
  const memberId = parseInt(req.params.id);
  const member = members.find((m) => m.id === memberId);
  if (!member) {
    return res
      .status(404)
      .json({ message: `Member with ID ${memberId} not found` });
  }
  const { name, email, membershipType } = req.body;
  if (name) member.name = name;
  if (email) member.email = email;
  if (membershipType) member.membershipType = membershipType;
  await writeData(filePath, members);
  res.status(200).json({ message: "Member updated Successfully", member });
};

//delete member
export const deleteMember = async (req, res) => {
  const members = await readData(filePath);
  const memberId = parseInt(req.params.id);
  const initialLength = members.length;
  const filteredMembers = members.filter((m) => m.id !== memberId);
  if (filteredMembers.length === initialLength) {
    return res.status(404).json({
      message: `Member with ID ${memberId} not found`,
    });
  }

  await writeData(filePath, filteredMembers);
  res.status(200).json({ message: "Members Deleted Successfully" });
};
