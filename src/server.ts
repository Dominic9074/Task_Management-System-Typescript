import { TaskRepository } from "./repositories/task.repository";
import { UserRepository } from "./repositories/user.repository";
import { TaskService } from "./services/task.service";
import { UserService } from "./services/user.service";


const userRepository = new UserRepository();
const taskRepository = new TaskRepository();

const userService = new UserService(userRepository);
const taskService = new TaskService(taskRepository);

