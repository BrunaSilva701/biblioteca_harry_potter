import { Component } from '@angular/core';
import { Livro } from '../models/livro';
import { LivrosService } from '../services/livros.service';

@Component({
  selector: 'app-tab1',
  templateUrl: './tab1.page.html',
  styleUrls: ['./tab1.page.scss'],
  standalone: false,
})
export class Tab1Page {

  livros: Livro[] = [];
  livroSelecionado: Livro | null = null;

  carregando: boolean = false;
  erro: string = '';

  constructor(private livrosService: LivrosService) { }

  getAno(releaseDate: string): string {
    return releaseDate.split(',').pop()?.trim() || '';
  }

  selecionarLivro(livro: Livro) {
    this.livroSelecionado = livro;
  }

  buscarLivros() {
    this.carregando = true;
    this.erro = '';
    this.livroSelecionado = null;

    this.livrosService.getLivros().subscribe({

      next: (resposta: Livro[]) => {
        this.livros = resposta;
        this.carregando = false;

        console.log('Livros recebidos:', this.livros);
      },

      error: (erro: any) => {
        console.error('Erro ao buscar livros:', erro);

        this.erro = 'Não foi possível carregar os livros. Tente novamente.';
        this.carregando = false;
      }

    });
  }

}