import { BeforeInsert, BeforeUpdate, Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import bcrypt from "bcrypt";

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({})
  name: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column({
    type: "enum",
    enum: ["user", "admin"],
    default: "user"
  })
  role: string;

  @CreateDateColumn({ type: "timestamp" , default: new Date() })
  createdAt: Date;

  @UpdateDateColumn({ type: "timestamp" , default: new Date() })
  updatedAt: Date;

  @BeforeInsert()
  async hashPasswordBeforeInsert() {
    this.password = await bcrypt.hash(this.password, 10)
  }

  @BeforeUpdate()
  async hashPasswordBeforeUpdate() {
    // Prevent double hashing
    if (this.password && !this.password.startsWith("$2b$")) {
      this.password = await bcrypt.hash(this.password, 10);
    }
  }
}