import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { User } from "../../users/entity/users.entity";

@Entity()
export class Departments {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: false})
  name: string;

  @Column({ nullable: true})
  parentId: number;

  @Column({ nullable: true})
  userId: number;

  @ManyToOne(() => Departments, (departments) => departments.children, { nullable: true})
  @JoinColumn({ name: "parent_id"})
  parent?: Departments;

  @OneToMany(() => Departments, (departments) => departments.parent, { nullable: true })
  children: Departments[];

  @ManyToOne(() => User)
  @JoinColumn({ name: "user_id"})
  user: User;

  @CreateDateColumn({ type: "timestamptz", default: new Date()})
  createdAt: Date;

  @UpdateDateColumn({ type: "timestamptz", default: new Date()})
  updatedAt: Date;
}