from odoo import models, fields, api

class Product(models.Model):
    _name = 'product.manager'
    _description = 'Produit'

    name = fields.Char(string="Nom du produit", required=True)
    price = fields.Float(string="Prix unitaire", required=True)
    stock = fields.Integer(string="Stock disponible", default=0)
    total_value = fields.Float(string="Valeur du stock", compute="_compute_total_value", store=True)

    @api.depends('price', 'stock')
    def _compute_total_value(self):
        for record in self:
            record.total_value = record.price * record.stock
