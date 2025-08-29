from flask import Flask, render_template

app = Flask(__name__)

@app.route('/')
def entrada():
    return render_template('entrada.html')

@app.route('/doende_horrendo')
def sobre():
    return render_template('doendehorrendo.html')

@app.route('/api/peixe_koi')
def api_peixe_koi():
    conteudo_html = """
    <h2>O peixe koi morreu às 12:42 do dia 13 de outubro de 1983 por conta de uma overdose cruel.</h2>
    """
    return conteudo_html

if __name__ == "__main__":
    app.run(debug=True)
        






