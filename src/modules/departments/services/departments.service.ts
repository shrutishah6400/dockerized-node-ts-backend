import { Request, Response } from "express";
import AppDataSource from "../../../config/db.config";
import { ResponseHandler } from "../../../utils/responseHandler";
import { User } from "../../users/entity/users.entity";
import { Departments } from "../entity/department.entity";

const departmentRepo = AppDataSource.getRepository(Departments);

export class DepartmentService {
  public static async createUser(
    req: Partial<Request> | any,
    res: Response | any
  ) {
    try {
      const { parentId, name } = req.body;
      const user = req?.user;

      let query: any;
      if (parentId) {
        const parent = await departmentRepo.query(
          `select * from departments where id = $1`,
          [parentId]
        );
        if (!parent || parent.length === 0) {
          return ResponseHandler.error(res, "Department parent not found.");
        }
        query = `Insert into departments (name, parent_id, user_id) VALUES ($1, $2, $3) RETURNING *`;
      } else {
        query = `Insert into departments (name, user_id) VALUES ($1, $2) RETURNING *`;
      }

      const saveDepartment = await departmentRepo.query(
        query,
        parentId ? [name, parentId, user?.id] : [name, user?.id]
      );
      return ResponseHandler.success(
        res,
        "Department saved successfully.",
        saveDepartment,
        200
      );
    } catch (error) {
      throw error;
    }
  }

  public static async getAllDepartments(
    req: Partial<Request> | any,
    res: Response | any
  ) {
    try {
      const {
        page = 1,
        limit = 10,
        key = "id",
        keyOrder = "ASC",
        search,
      } = req.query;

      const offset = (page - 1) * limit;

      let whereClause = "";
      const params: any[] = [];

      if (search && String(search.trim()) !== null) {
        whereClause = `WHERE name ILIKE $1`;
        params.push(`%${search}%`);
      }

      params.push(limit, offset);

      const department = await departmentRepo.query(
        `
          SELECT d.id, d.name, d.parent_id, p.name AS parent_name from departments d
          LEFT JOIN departments p ON d.parent_id = p.id
          ${whereClause} 
          ORDER BY ${key} ${keyOrder}
          LIMIT $${params.length - 1} OFFSET $${params.length}
        `,
        params
      );

      console.log("department....................", department);

      let countQuery = `SELECT COUNT(*) FROM departments`;
      let countParams: any[] = [];

      if (search) {
        countQuery += ` WHERE name ILIKE $1`;
        countParams.push(`%${search}%`);
      }
      let totalCount = await departmentRepo.query(countQuery, countParams);
      totalCount = parseInt(totalCount[0].count, 10);

      return ResponseHandler.success(
        res,
        "Department list fetch successfully.",
        {
          data: department,
          page: page || 0,
          limit: limit || 0,
          total: totalCount || 0,
          pagePerRecord: department.length || 0,
          totalPages: Math.ceil(totalCount / Number(limit)) || 0,
        },
        200
      );
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  public static async getHirechy(
    req: Partial<Request> | any,
    res: Response | any
  ) {
    try {
      const departments = await departmentRepo.query(
        `select * from departments`
      );

      const buildTree = (list: any, parentId = null) => {
        return list
          .filter((item: any) => item.parent_id === parentId)
          .map((item: any) => ({
            ...item,
            children: buildTree(list, item.id),
          }));
      };

      const hierarchy = buildTree(departments);
      return ResponseHandler.success(
        res,
        "Departments fetch success.",
        hierarchy,
        200
      );
    } catch (error) {
      throw error;
    }
  }

  public static async getDepartment(req: Request | any, res: Response) {
    try {
      const { id } = req.params;
      const getDepartment = await departmentRepo.query(
        `select * from departments where id = $1`,
        [id]
      );
      if (!getDepartment) {
        return ResponseHandler.error(
          res,
          "Department not found.",
          getDepartment,
          400
        );
      }
      return ResponseHandler.success(
        res,
        "Department fetch success.",
        getDepartment,
        200
      );
    } catch (error) {
      throw error;
    }
  }

  public static async editDepartment(req: Request | any, res: Response) {
    try {
      const department = req.body;
      const findDepartment = await departmentRepo.query(
        `select * from departments where id = $1`,
        [department.id]
      );

      if (!findDepartment || findDepartment.length === 0) {
        return ResponseHandler.error(res, "Department Not Found", [], 400);
      }

      const [updateDepartment] = await departmentRepo.query(
        `UPDATE departments SET name = $1, parent_id = $2 WHERE id = $3 RETURNING *`,
        [department.name, department.parentId, department.id]
      );

      // const updateDepartment = await departmentRepo.update(
      //   { id: department.id },
      //   department
      // );
      return ResponseHandler.success(
        res,
        "Department update success",
        updateDepartment,
        200
      );
    } catch (error) {
      throw error;
    }
  }

  public static async deleteDepartment(req: Request | any, res: Response) {
    try {
      const { id } = req.params;

      const department = await departmentRepo.query(
        `Select * from departments where id = $1`,
        [id]
      );

      if (!department) {
        return ResponseHandler.error(res, "Department not found.", [], 400);
      }

      const deleteDepartment = await departmentRepo.query(
        `UPDATE departments SET updated_at = NOW() where id = $1`,
        [id]
      );

      return ResponseHandler.success(res, "Department delete success", {}, 200);
    } catch (error) {
      throw error;
    }
  }
}
