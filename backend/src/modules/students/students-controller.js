const asyncHandler = require("express-async-handler");
const {
  getAllStudents,
  addNewStudent,
  getStudentDetail,
  setStudentStatus,
  updateStudent,
} = require("./students-service");

const buildStudentPayload = (body, userId) => {
  const payload = {
    name: body.name,
    gender: body.gender,
    phone: parseInt(body.phone),
    email: body.email,
    dob: body.dob,
    currentAddress: body.currentAddress,
    permanentAddress: body.permanentAddress,
    fatherName: body.fatherName,
    fatherPhone: parseInt(body.fatherPhone),
    motherName: body.motherName,
    motherPhone: parseInt(body.motherPhone),
    guardianName: body.guardianName,
    guardianPhone: parseInt(body.guardianPhone),
    relationOfGuardian: body.relationOfGuardian,
    systemAccess: body.systemAccess,
    class: body.class,
    section: body.section,
    roll: body.roll,
    admissionDate: body.admissionDate,
  };

  if (userId) {
    payload.userId = userId;
  }

  return payload;
};
const handleGetAllStudents = asyncHandler(async (req, res) => {
  const payload = {
    name: req.query.name,
    className: req.query.class,
    section: req.query.section,
    roll: req.query.roll,
  };

  const students = await getAllStudents(payload);

  res.json({ students });
});

const handleAddStudent = asyncHandler(async (req, res) => {
  const payload = buildStudentPayload(req.body);

  const message = await addNewStudent(payload);

  res.json(message);
});

const handleUpdateStudent = asyncHandler(async (req, res) => {
  const studentId = req.params.id;
  const payload = buildStudentPayload(req.body, studentId);

  const message = await updateStudent(payload);

  res.json(message);
});

const handleGetStudentDetail = asyncHandler(async (req, res) => {
  const studentId = req.params.id;
  const student = await getStudentDetail(studentId);

  res.json(student);
});

const handleStudentStatus = asyncHandler(async (req, res) => {
  const studentId = req.params.id;
  const reviewerId = req.user.id;
  const { status } = req.body;

  const message = await setStudentStatus({
    userId: studentId,
    reviewerId,
    status,
  });

  res.json(message);
});

module.exports = {
  handleGetAllStudents,
  handleGetStudentDetail,
  handleAddStudent,
  handleStudentStatus,
  handleUpdateStudent,
};
