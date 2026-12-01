from sqlalchemy import Column, Integer, String, Date
from database import Base
from sqlalchemy import ForeignKey
from sqlalchemy.orm import relationship, backref


class Planta(Base):
    __tablename__ = "Plantas"

    id = Column(Integer, primary_key=True, index=True)
    nome = Column(String, nullable=False)
    especie = Column(String, nullable=False)
    data_plantio = Column(Date, nullable=False)
    local = Column(String, nullable=False)

    registros = relationship(
        "RegistroCrescimento",
        backref="planta",
        cascade="all, delete-orphan"
    )

    cuidados = relationship(
        "Cuidado",
        backref="planta",
        cascade="all, delete-orphan"
    )


class RegistroCrescimento(Base):
    __tablename__ = "Registro_Crescimento"

    id_registro = Column(Integer, primary_key=True, index=True)
    data_registro = Column(Date, nullable=False)
    altura = Column(Integer, nullable=True)
    descricao = Column(String, nullable=False)

    planta_id = Column(
        Integer,
        ForeignKey("Plantas.id"),
        primary_key=True
    )


class Cuidado(Base):
    __tablename__ = "Cuidados"

    id_cuidado = Column(Integer, primary_key=True, index=True)
    tipo = Column(String, nullable=False)
    descricao = Column(String, nullable=False)
    data_cuidado = Column(Date, nullable=False)

    planta_id = Column(
        Integer,
        ForeignKey("Plantas.id"),
        nullable=False
    )

    planta = relationship("Planta", backref="cuidados")

