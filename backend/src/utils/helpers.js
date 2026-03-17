exports.successResponse = (data, message = "success") => {
  return {
    status: "success",
    message,
    data,
  };
};

exports.errorResponse = (message = "error") => {
  return {
    status: "error",
    message,
  };
};

exports.validateNote = (note) => {

  if (!note.title || note.title.trim().length === 0) {
    throw {
      statusCode: 400,
      message: "Note title is required",
    };
  }

};