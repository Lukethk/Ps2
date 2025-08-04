create database formulario
USE formulario

CREATE TABLE CategoriaArticulo (
    CategoriaID      INT IDENTITY PRIMARY KEY,
    NombreCategoria  NVARCHAR(100)  NOT NULL UNIQUE
);

CREATE TABLE Articulo (
    ArticuloID       INT IDENTITY PRIMARY KEY,
    CategoriaID      INT NOT NULL
        FOREIGN KEY REFERENCES CategoriaArticulo(CategoriaID),
    NombreArticulo   NVARCHAR(100)  NOT NULL UNIQUE,
    TieneTalla       BIT            NOT NULL DEFAULT 0,
    UnidadDefecto    NVARCHAR(20)   NULL
);

CREATE TABLE Brigada (
    BrigadaID          INT IDENTITY PRIMARY KEY,
    NombreBrigada      NVARCHAR(100) NOT NULL,
    BomberosActivos    INT           NULL,
    TelefonoComandante VARCHAR(20)   NULL,
    EncargadoLogistica NVARCHAR(100) NULL,
    TelefonoLogistica  VARCHAR(20)   NULL,
    NumeroEmergencia   VARCHAR(20)   NULL,
    CreadoEn           DATETIME2     NOT NULL DEFAULT SYSDATETIME()
);

CREATE TABLE FormularioNecesidad (
    FormularioID  INT IDENTITY PRIMARY KEY,
    BrigadaID     INT NOT NULL
        FOREIGN KEY REFERENCES Brigada(BrigadaID),
    FechaFormulario DATE        NOT NULL DEFAULT CAST(SYSDATETIME() AS DATE),
    Estado          VARCHAR(20) NOT NULL DEFAULT 'PENDIENTE',
    Observaciones   NVARCHAR(500) NULL
);

CREATE TABLE DetalleFormularioNecesidad (
    DetalleID      INT IDENTITY PRIMARY KEY,
    FormularioID   INT NOT NULL
        FOREIGN KEY REFERENCES FormularioNecesidad(FormularioID)
        ON DELETE CASCADE,
    ArticuloID     INT NOT NULL
        FOREIGN KEY REFERENCES Articulo(ArticuloID),
    Talla          NVARCHAR(10)  NULL,
    Cantidad       INT           NOT NULL,
    Observaciones  NVARCHAR(500) NULL
);

CREATE NONCLUSTERED INDEX IX_Detalle_Articulo ON DetalleFormularioNecesidad(ArticuloID);

CREATE NONCLUSTERED INDEX IX_Formulario_Brigada_Estado ON FormularioNecesidad(BrigadaID, Estado);
