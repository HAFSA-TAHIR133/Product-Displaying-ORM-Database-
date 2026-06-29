'use strict';

  export async function up (queryInterface, Sequelize) {
    queryInterface.createTable("Product",{
      id:{type:Sequelize.INTEGER,primaryKey:true,autoIncrement:true},
          name:{type:Sequelize.STRING,allowNull:false},
          price:{type:Sequelize.FLOAT,allowNull:false},
          category:{type:Sequelize.STRING,allowNull:false},
          imageUrl:{type:Sequelize.TEXT,allowNull:false},
          createdAt:{type:Sequelize.DATE,allowNull: false,defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
          },
          updatedAt: {
              type: Sequelize.DATE,
              allowNull: false,
              defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
          }
    });

    // insert data at runtim
  //   await queryInterface.bulkInsert('Products', [
  //   {
  //     name: "Laptop",
  //     price: 70000,
  //     category: "electronics",
  //     imageUrl: "http://localhost:3000/images/laptop.jpeg",
  //     createdAt: new Date(),
  //     updatedAt: new Date()
  //   }
  // ]);

  // query to run it pnpm dlx sequelize-cli seed:generate 20260627133052-create-Product.js
  };

  export async function down (queryInterface, Sequelize) {
    queryInterface.dropTable("Product");
  };
