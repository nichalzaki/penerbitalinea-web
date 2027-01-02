/**
 * Alinea Book Catalog — Frontend Script v2
 *
 * Features:
 *   - Server-side rendered catalog with modal details
 *   - cover_image field support
 *   - Modal with all book information
 *   - WhatsApp buy button with proper escaping
 *   - Error handling & timeout protection
 *   - Memory leak prevention
 *   - XSS protection via improved HTML escaping
 */

( function () {
	'use strict';

	// WANumber from PHP localization (wp_localize_script)
	var WA_NUMBER = window.AlineaConfig ? window.AlineaConfig.waNumber : '';
	var API_TIMEOUT = window.AlineaConfig ? window.AlineaConfig.apiTimeout : 5000;

	/**
	 * Enhanced HTML escaping to prevent XSS
	 * Uses DOM TextContent method which is more reliable than manual replacement
	 */
	function escHtml( str ) {
		if ( ! str ) return '';
		var div = document.createElement( 'div' );
		div.textContent = String( str );
		return div.innerHTML;
	}

	// Thumbnail WebP ringan dari repo katalog (covers/thumb/*.webp); kalau belum ada, pakai sampul asli
	var COVER_V = '20261230'; // naikkan bila file sampul lama diganti
	function cv( u ) {
		// Sampul dari server katalog (Cloudflare), bukan jsDelivr yang membatasi ukuran repo 50 MB
		var m = String( u || '' ).match( /^https:\/\/cdn\.jsdelivr\.net\/gh\/nichalzaki\/katalog-alinea@[^/]+(\/covers\/[^?#]+)/ );
		return m ? 'https://katalog.penerbitalinea.com' + m[1].replace( /,/g, '%2C' ) + '?v=' + COVER_V : u;
	}
	function thumbUrl( u ) {
		return /\/covers\/[^/]+\.(jpe?g|png|webp)$/i.test( u || '' ) && ! /\/covers\/thumb\//.test( u )
			? u.replace( '/covers/', '/covers/thumb/' ).replace( /\.(jpe?g|png|webp)$/i, '.webp' ) : u;
	}
	window.alineaCoverFail = function ( img ) {
		var orig = img.getAttribute( 'data-orig' );
		if ( orig && ! img.getAttribute( 'data-tried' ) ) { img.setAttribute( 'data-tried', '1' ); img.src = orig; return; }
		var d = document.createElement( 'div' ); d.className = 'book-card__no-cover';
		var sp = document.createElement( 'span' ); sp.textContent = ( img.alt || '??' ).slice( 0, 2 );
		d.appendChild( sp ); img.replaceWith( d );
	};

	function buildCard( book, index ) {
		var cover = book.cover_image
			? '<img src="' + escHtml( cv( thumbUrl( book.cover_image ) ) ) + '" data-orig="' + escHtml( cv( book.cover_image ) ) + '" alt="' + escHtml( book.title || 'Book cover' ) + '" width="320" height="480" loading="' + ( index < 4 ? 'eager' : 'lazy' ) + '" decoding="async"' + ( index < 2 ? ' fetchpriority="high"' : '' ) + ' onerror="alineaCoverFail(this)" />'
			: '<div class="book-card__no-cover"><span>' + escHtml( ( book.title || '??' ).slice( 0, 2 ) ) + '</span></div>';

		return '<article class="book-card" role="button" tabindex="0" data-book-index="' + index + '" aria-label="Lihat detail ' + escHtml( book.title || 'Buku' ) + '">'
			+ '<div class="book-card__cover">' + cover + '</div>'
			+ '</article>';
	}

	function createModal() {
		if ( document.getElementById( 'al-book-modal' ) ) return;

		var overlay = document.createElement( 'div' );
		overlay.id = 'al-book-modal';
		overlay.className = 'al-modal-overlay';
		overlay.setAttribute( 'role', 'dialog' );
		overlay.setAttribute( 'aria-modal', 'true' );
		overlay.setAttribute( 'aria-label', 'Detail buku' );
		overlay.innerHTML = '<div class="al-modal-box">'
			+ '<button class="al-modal-close" aria-label="Tutup modal">&times;</button>'
			+ '<div class="al-modal-content"></div>'
			+ '</div>';

		document.body.appendChild( overlay );

		// Close modal on overlay click
		overlay.addEventListener( 'click', function ( e ) {
			if ( e.target === overlay ) closeModal();
		} );

		// Close button
		overlay.querySelector( '.al-modal-close' ).addEventListener( 'click', closeModal );

		// Close on ESC key
		document.addEventListener( 'keydown', function ( e ) {
			if ( e.key === 'Escape' && overlay.classList.contains( 'is-open' ) ) {
				closeModal();
			}
		} );

		// Trap focus in modal (accessibility)
		document.addEventListener( 'keydown', function ( e ) {
			if ( e.key === 'Tab' && overlay.classList.contains( 'is-open' ) ) {
				var focusable = overlay.querySelectorAll( 'button, a, [tabindex]' );
				var firstElement = focusable[0];
				var lastElement = focusable[ focusable.length - 1 ];

				if ( ! firstElement ) return;

				if ( e.shiftKey ) {
					if ( document.activeElement === firstElement ) {
						e.preventDefault();
						lastElement.focus();
					}
				} else {
					if ( document.activeElement === lastElement ) {
						e.preventDefault();
						firstElement.focus();
					}
				}
			}
		} );
	}

	function openModal( book ) {
		var overlay = document.getElementById( 'al-book-modal' );
		if ( ! overlay ) return;

		var cover = book.cover_image
			? '<img src="' + escHtml( cv( book.cover_image ) ) + '" alt="' + escHtml( book.title || 'Book cover' ) + '" />'
			: '<div class="al-modal-no-cover"><span>' + escHtml( ( book.title || '??' ).slice( 0, 2 ) ) + '</span></div>';

		var metaRows = '';
		if ( book.author )   metaRows += '<tr><th>Penulis</th><td>' + escHtml( book.author ) + '</td></tr>';
		if ( book.category ) metaRows += '<tr><th>Kategori</th><td>' + escHtml( book.category ) + '</td></tr>';
		if ( book.isbn )     metaRows += '<tr><th>ISBN</th><td>' + escHtml( book.isbn ) + '</td></tr>';
		if ( book.size )     metaRows += '<tr><th>Ukuran</th><td>' + escHtml( book.size ) + '</td></tr>';
		if ( book.pages && book.pages > 0 ) metaRows += '<tr><th>Halaman</th><td>' + escHtml( book.pages ) + ' hlm</td></tr>';
		if ( book.price && book.price > 0 ) metaRows += '<tr><th>Harga</th><td>Rp ' + Number( book.price ).toLocaleString( 'id-ID' ) + '</td></tr>';

		var badges = '';
		if ( book.coming_soon ) badges += '<span class="al-modal-badge al-modal-badge--soon">Segera Terbit</span>';
		if ( book.label )       badges += '<span class="al-modal-badge">' + escHtml( book.label ) + '</span>';

		var description = book.description
			? '<p class="al-modal-description">' + escHtml( book.description ) + '</p>'
			: '';

		// Build WhatsApp message with proper encoding
		if ( WA_NUMBER ) {
			var waText = encodeURIComponent( 'Halo, saya tertarik dengan buku "' + ( book.title || 'Buku' ) + '". Apakah masih tersedia?' );
			var waBtn = '<a class="al-modal-wa-btn" href="https://wa.me/' + escHtml( WA_NUMBER ) + '?text=' + waText + '" target="_blank" rel="noopener">'
				+ '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style="flex-shrink:0"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>'
				+ 'Beli via WhatsApp'
				+ '</a>';
		} else {
			var waBtn = '';
		}

		overlay.querySelector( '.al-modal-content' ).innerHTML =
			'<div class="al-modal-cover">' + cover + '</div>'
			+ '<div class="al-modal-info">'
			+ ( badges ? '<div class="al-modal-badges">' + badges + '</div>' : '' )
			+ '<h2 class="al-modal-title">' + escHtml( book.title || 'Buku' ) + '</h2>'
			+ description
			+ ( metaRows ? '<table class="al-modal-meta"><tbody>' + metaRows + '</tbody></table>' : '' )
			+ '<div class="al-modal-actions">' + waBtn
			+ ( book.slug ? '<a class="al-modal-wa-btn" style="background:#2c3e6b" href="https://katalog.penerbitalinea.com/buku/' + encodeURIComponent( book.slug ) + '/">Lihat di Katalog</a>' : '' )
			+ '</div>'
			+ '</div>';

		overlay.classList.add( 'is-open' );
		document.body.style.overflow = 'hidden';
		overlay.querySelector( '.al-modal-close' ).focus();
	}

	function closeModal() {
		var overlay = document.getElementById( 'al-book-modal' );
		if ( overlay ) overlay.classList.remove( 'is-open' );
		document.body.style.overflow = '';
	}

	function renderError( grid ) {
		grid.innerHTML = '<div class="book-catalog__error"><p>Gagal memuat katalog. <a href="https://katalog.penerbitalinea.com" target="_blank" rel="noopener">Buka katalog →</a></p></div>';
	}

	/**
	 * Fetch with timeout protection
	 */
	function fetchWithTimeout( url, timeout ) {
		return Promise.race( [
			fetch( url ).then( function ( res ) {
				if ( ! res.ok ) throw new Error( 'HTTP ' + res.status );
				return res.json();
			} ),
			new Promise( function ( _, reject ) {
				setTimeout( function () { reject( new Error( 'timeout' ) ); }, timeout );
			} )
		] );
	}

	function initCatalogs() {
		createModal();

		document.querySelectorAll( '.alinea-book-catalog' ).forEach( function ( section ) {
			var apiUrl   = section.dataset.api      || '';
			var category = section.dataset.category || '';
			var limit    = parseInt( section.dataset.limit, 10 ) || 6;
			var grid     = section.querySelector( '[id^="book-catalog-"]' );

			if ( ! grid ) return;

			if ( ! apiUrl ) {
				grid.innerHTML = '<p class="book-catalog__empty">URL API belum dikonfigurasi.</p>';
				return;
			}

			var params = new URLSearchParams();
			if ( category ) params.set( 'category', category );
			params.set( 'limit', limit );

			var url = apiUrl + ( apiUrl.indexOf( '?' ) !== -1 ? '&' : '?' ) + params.toString();

			// Fetch with timeout and error handling
			fetchWithTimeout( url, API_TIMEOUT )
				.then( function ( data ) {
					var books = Array.isArray( data ) ? data : ( data.books || data.data || [] );

					if ( ! books.length ) {
						grid.innerHTML = '<p class="book-catalog__empty">Tidak ada buku ditemukan.</p>';
						return;
					}

					var sliced = books.slice( 0, limit );
					grid.innerHTML = sliced.map( buildCard ).join( '' );

					// Attach event listeners without memory leaks
					grid.querySelectorAll( '.book-card' ).forEach( function ( card ) {
						var idx  = parseInt( card.dataset.bookIndex, 10 );
						var book = sliced[ idx ];

						if ( ! book ) return;

						function trigger() { openModal( book ); }
						function handleKeydown( e ) {
							if ( e.key === 'Enter' || e.key === ' ' ) {
								e.preventDefault();
								trigger();
							}
						}

						card.addEventListener( 'click', trigger );
						card.addEventListener( 'keydown', handleKeydown );

						// Store cleanup function on card (no memory leak on re-render)
						card.__cleanup = function () {
							card.removeEventListener( 'click', trigger );
							card.removeEventListener( 'keydown', handleKeydown );
						};
					} );
				} )
				.catch( function ( err ) {
					console.error( 'Book catalog error:', err );
					renderError( grid );
				} );
		} );
	}

	// Initialize when DOM is ready
	if ( document.readyState === 'loading' ) {
		document.addEventListener( 'DOMContentLoaded', initCatalogs );
	} else {
		initCatalogs();
	}

} )();
