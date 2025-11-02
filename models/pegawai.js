module.exports = (sequelize, DataTypes) => {
    const Pegawai = sequelize.define("Pegawai", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    title:{
        type: DataTypes.STRING,
    },
    description: {
        type: DataTypes.STRING
    },
    author: {
        type: DataTypes.STRING
    }
});
return Pegawai;
}
        