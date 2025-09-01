{
    'name': 'Product Manager',
    'version': '1.0',
    'summary': 'Gestion simple des produits',
    'description': 'Un module Odoo simple pour gérer les produits avec prix et stock',
    'category': 'Inventory',
    'author': 'Gaston',
    'depends': ['base'],
    'data': [
        'views/product_views.xml',
    ],
    'installable': True,
    'application': True,
}