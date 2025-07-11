
import * as Yup from "yup";

const validationSchema = Yup.object().shape({
  email: Yup.string().required("Email is required").email("Invalid email format"),
  password: Yup.string().min(6, "Password must be at least 6 characters long"),
});

export default validationSchema;
